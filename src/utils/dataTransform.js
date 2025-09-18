// utils/dataTransform.js

/**
 * Transform raw CSV data to dashboard format
 * @param {Array} rawData - Raw CSV data
 * @returns {Array} Transformed reseller data
 */
export const transformResellerData = (rawData) => {
  return rawData.map(row => ({
    bb_id_reseller: row.bb_id_reseller,
    latitude: parseFloat(row.latitude),
    longitude: parseFloat(row.longitude),
    building_type: row.building_type || 'unknown',
    capacity_reasoning: row.capacity_reasoning || 'No analysis available',
    confidence: parseFloat(row.confidence) || 0,
    device_capacity_score: row.device_capacity_score || 'under_20',
    estimated_capacity: parseFloat(row.estimated_capacity) || 0,
    final_classification: row.final_classification || 'RESELLER',
    analysis_status: row.analysis_status || 'success',
    processed_at: row.processed_at || new Date().toISOString(),
    
    // Derived fields for dashboard
    risk_level: getRiskLevel(row),
    estimated_users: getEstimatedUsers(row),
    revenue_potential: getRevenuePotential(row)
  }));
};

/**
 * Determine risk level based on confidence and capacity
 * @param {Object} row - CSV row data
 * @returns {string} Risk level: 'high', 'medium', 'low'
 */
export const getRiskLevel = (row) => {
  const confidence = parseFloat(row.confidence) || 0;
  const capacity = row.device_capacity_score ? String(row.device_capacity_score).toLowerCase() : '';
  
  // High risk: High confidence AND high capacity potential
  if (confidence >= 85 && (capacity.includes('high') || capacity.includes('50') || capacity.includes('100'))) {
    return 'high';
  }
  
  // Medium risk: Medium confidence OR medium capacity
  if (confidence >= 70 || capacity.includes('medium') || capacity.includes('30')) {
    return 'medium';
  }
  
  // Low risk: Low confidence AND low capacity
  return 'low';
};

/**
 * Estimate user count based on capacity data
 * @param {Object} row - CSV row data
 * @returns {number} Estimated user count
 */
export const getEstimatedUsers = (row) => {
  const capacity = parseFloat(row.estimated_capacity) || 0;
  const capacityScore = row.device_capacity_score ? String(row.device_capacity_score).toLowerCase() : '';
  
  // Base calculation from estimated capacity
  let users = capacity * 2.5; // Multiplier for user estimation
  
  // Adjust based on capacity score
  if (capacityScore.includes('under') || capacityScore.includes('20')) {
    users = Math.max(15, Math.min(45, users));
  } else if (capacityScore.includes('30')) {
    users = Math.max(25, Math.min(75, users));
  } else if (capacityScore.includes('50')) {
    users = Math.max(40, Math.min(120, users));
  } else if (capacityScore.includes('high') || capacityScore.includes('100')) {
    users = Math.max(80, Math.min(200, users));
  }
  
  return Math.round(users);
};

/**
 * Calculate revenue potential in millions IDR
 * @param {Object} row - CSV row data
 * @returns {number} Revenue potential
 */
export const getRevenuePotential = (row) => {
  const users = getEstimatedUsers(row);
  const confidence = parseFloat(row.confidence) || 0;
  
  // Base revenue per user per month (in thousands IDR)
  const baseRevenue = 150; // 150K IDR per user
  
  // Confidence multiplier (higher confidence = higher conversion rate)
  const confidenceMultiplier = confidence / 100;
  
  // Annual revenue in millions IDR
  const annualRevenue = (users * baseRevenue * 12 * confidenceMultiplier) / 1000000;
  
  return Math.round(annualRevenue * 10) / 10; // Round to 1 decimal place
};

/**
 * Get risk color class for UI
 * @param {string} riskLevel - Risk level
 * @returns {string} Tailwind CSS class
 */
export const getRiskColor = (riskLevel) => {
  switch(riskLevel) {
    case 'high': return 'bg-red-500';
    case 'medium': return 'bg-yellow-500'; 
    case 'low': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

/**
 * Get confidence color class for UI
 * @param {number} confidence - Confidence percentage
 * @returns {string} Tailwind CSS class
 */
export const getConfidenceColor = (confidence) => {
  if (confidence >= 80) return 'text-green-400';
  if (confidence >= 60) return 'text-yellow-400';
  return 'text-red-400';
};

/**
 * Convert coordinates to map position percentage
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {Object} Map position {x, y} in percentages
 */
export const coordsToMapPosition = (lat, lng) => {
  // Simple projection for Indonesia region
  const x = ((lng + 180) / 360) * 100;
  const y = ((90 - lat) / 180) * 100;
  
  // Clamp to visible map area
  return {
    x: Math.max(5, Math.min(90, x)),
    y: Math.max(10, Math.min(80, y))
  };
};

/**
 * Calculate user potential breakdown
 * @param {Array} resellers - Reseller data array
 * @returns {Object} User potential breakdown
 */
export const getUserPotentialBreakdown = (resellers) => {
  if (!resellers || !Array.isArray(resellers) || resellers.length === 0) {
    return { low: 0, mid: 0, high: 0, acquisitionPotential: 0 };
  }

  const low = resellers.filter(r => r.estimated_users < 50).length;
  const mid = resellers.filter(r => r.estimated_users >= 50 && r.estimated_users < 100).length;
  const high = resellers.filter(r => r.estimated_users >= 100).length;
  
  const totalHighConfidence = resellers.filter(r => r.confidence >= 70).length;
  const acquisitionPotential = Math.round((totalHighConfidence / resellers.length) * 100);
  
  return { low, mid, high, acquisitionPotential };
};