// services/dataService.js
import Papa from 'papaparse';

class DataService {
  constructor() {
    this.csvPath = '/device_capacity_results_1754681008.csv';
  }

  async loadResellerData() {
    try {
      const response = await fetch(this.csvPath);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      const csvContent = await response.text();
      
      const result = Papa.parse(csvContent, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        transformHeader: (header) => header.trim()
      });

      const validData = result.data.filter(this.validateRow);
      return validData;
    } catch (error) {
      throw new Error(`Failed to load CSV data: ${error.message}`);
    }
  }

  validateRow(row) {
    return row.latitude && row.longitude && row.bb_id_reseller;
  }

  getMockData() {
    return [
      // mock data sama seperti sebelumnya
    ];
  }

  getDashboardStats(resellers) {
    return {
      activePartners: 24,
      detectedToday: resellers.length,
      highRisk: resellers.filter(r => r.risk_level === 'high').length
    };
  }
}

export default new DataService();