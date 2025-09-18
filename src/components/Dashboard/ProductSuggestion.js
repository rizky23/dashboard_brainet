// components/Dashboard/ProductSuggestion.js
import React from 'react';
import { Target, DollarSign } from 'lucide-react';

const ProductSuggestion = ({ selectedReseller }) => {
  // Generate product recommendations based on reseller data
  const getProductRecommendations = () => {
    const baseProducts = [
      { name: 'Halo Fiber 100M', price: '350K', baseMatch: 85 },
      { name: 'Orbit Max', price: '150K', baseMatch: 80 },
      { name: 'Voice Bundle', price: '275K', baseMatch: 75 },
      { name: 'SimPATI Loop', price: '89K', baseMatch: 70 },
      { name: 'Kartu Halo', price: '199K', baseMatch: 78 }
    ];

    if (!selectedReseller) return baseProducts.map(p => ({ ...p, match: `${p.baseMatch}%` }));

    // Adjust match percentage based on reseller characteristics
    return baseProducts.map(product => {
      let matchScore = product.baseMatch;
      
      // Higher confidence = better product match
      const confidenceBonus = (selectedReseller.confidence - 50) / 10;
      matchScore += confidenceBonus;
      
      // Building type influence
      if (selectedReseller.building_type?.includes('toko') || selectedReseller.building_type?.includes('kompleks')) {
        matchScore += 5; // Commercial areas prefer higher tier products
      }
      
      // Risk level influence
      if (selectedReseller.risk_level === 'high') {
        matchScore += 3;
      } else if (selectedReseller.risk_level === 'low') {
        matchScore -= 2;
      }
      
      matchScore = Math.max(60, Math.min(95, Math.round(matchScore)));
      
      return {
        ...product,
        match: `${matchScore}%`
      };
    });
  };

  const products = getProductRecommendations();

  return (
    <div className="col-start-4 row-start-1 row-end-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md rounded-xl p-4 border-8 border-red-600 min-h-96 max-h-screen">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-purple-400">Products</h3>
        <Target className="w-5 h-5 text-purple-400" />
      </div>
      
      <div className="space-y-3">
        {products.map((product, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-black/30 rounded-lg hover:bg-black/40 transition-all">
            <div>
              <p className="font-semibold text-white">{product.name}</p>
              <p className="text-sm text-gray-400">IDR {product.price}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-purple-400">{product.match}</p>
              <DollarSign className="w-4 h-4 text-green-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSuggestion;