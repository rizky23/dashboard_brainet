// hooks/useResellers.js
import { useState, useEffect } from 'react';
import dataService from '../services/dataService';
import { transformResellerData } from '../utils/dataTransform';

/**
 * Custom hook for managing reseller data
 * @returns {Object} Reseller data and state management
 */
export const useResellers = () => {
  const [resellers, setResellers] = useState([]);
  const [selectedReseller, setSelectedReseller] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dataSource, setDataSource] = useState('loading'); // 'csv', 'mock', 'loading'

  useEffect(() => {
    loadData();
  }, []);

  /**
   * Load reseller data from CSV or fallback to mock
   */
  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Try to load CSV data
      const rawData = await dataService.loadResellerData();
      const transformedData = transformResellerData(rawData);
      
      setResellers(transformedData);
      setDataSource('csv');
      
      // Set first reseller as selected
      if (transformedData.length > 0) {
        console.log('Setting first reseller as selected:', transformedData[0]);
        setSelectedReseller(transformedData[0]);
      }
      
    } catch (csvError) {
      console.warn('CSV loading failed, using mock data:', csvError.message);
      
      // Fallback to mock data
      try {
        const mockData = dataService.getMockData();
        const transformedMockData = transformResellerData(mockData);
        
        setResellers(transformedMockData);
        setDataSource('mock');
        setError(`CSV file not accessible: ${csvError.message}. Using demo data.`);
        
        if (transformedMockData.length > 0) {
          console.log('Setting first mock reseller as selected:', transformedMockData[0]);
          setSelectedReseller(transformedMockData[0]);
        }
        
      } catch (mockError) {
        setError('Failed to load any data');
        console.error('Mock data loading failed:', mockError);
      }
    } finally {
      setLoading(false);
    }
  };

  /**
   * Select a reseller by ID
   * @param {string} resellerId - Reseller ID to select
   */
  const selectReseller = (resellerId) => {
    console.log('Selecting reseller:', resellerId);
    const reseller = resellers.find(r => r.bb_id_reseller === resellerId);
    console.log('Found reseller:', reseller);
    if (reseller) {
      console.log('Setting selected reseller to:', reseller);
      setSelectedReseller(reseller);
    } else {
      console.log('Reseller not found for ID:', resellerId);
    }
  };

  /**
   * Get dashboard statistics
   * @returns {Object} Dashboard stats
   */
  const getDashboardStats = () => {
    return dataService.getDashboardStats(resellers);
  };

  /**
   * Filter resellers by criteria
   * @param {Object} filters - Filter criteria
   * @returns {Array} Filtered resellers
   */
  const filterResellers = (filters = {}) => {
    let filtered = [...resellers];
    
    if (filters.riskLevel) {
      filtered = filtered.filter(r => r.risk_level === filters.riskLevel);
    }
    
    if (filters.minConfidence) {
      filtered = filtered.filter(r => r.confidence >= filters.minConfidence);
    }
    
    if (filters.buildingType) {
      filtered = filtered.filter(r => r.building_type === filters.buildingType);
    }
    
    if (filters.coordinates) {
      // Filter by coordinate bounds
      const { north, south, east, west } = filters.coordinates;
      filtered = filtered.filter(r => 
        r.latitude <= north && 
        r.latitude >= south && 
        r.longitude <= east && 
        r.longitude >= west
      );
    }
    
    return filtered;
  };

  /**
   * Search resellers by coordinates
   * @param {string} coordString - Coordinate string like "-6.326, 107.305"
   * @returns {Object|null} Found reseller or null
   */
  const searchByCoordinates = (coordString) => {
    const coords = coordString.split(',').map(c => parseFloat(c.trim()));
    if (coords.length !== 2 || coords.some(isNaN)) {
      return null;
    }
    
    const [searchLat, searchLng] = coords;
    const tolerance = 0.01; // ~1km tolerance
    
    const found = resellers.find(r => 
      Math.abs(r.latitude - searchLat) < tolerance &&
      Math.abs(r.longitude - searchLng) < tolerance
    );
    
    if (found) {
      console.log('Found reseller by coordinates:', found);
      setSelectedReseller(found);
    }
    
    return found;
  };

  /**
   * Refresh data
   */
  const refreshData = () => {
    loadData();
  };

  // Debug: Log current selectedReseller
  console.log('Current selectedReseller in useResellers:', selectedReseller);

  return {
    // Data
    resellers,
    selectedReseller,
    
    // State
    loading,
    error,
    dataSource,
    
    // Actions
    selectReseller,
    searchByCoordinates,
    refreshData,
    
    // Computed
    getDashboardStats,
    filterResellers,
    
    // Metadata
    totalResellers: resellers.length,
    hasData: resellers.length > 0
  };
};