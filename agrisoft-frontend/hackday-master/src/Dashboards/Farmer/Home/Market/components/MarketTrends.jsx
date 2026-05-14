import React from 'react';
import { LineChart, BarChart, PieChart } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const MarketTrends = () => {
  const t = useTranslations();
  
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">{t.marketTrendsAnalysis}</h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <LineChart className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mb-2" />
            <h3 className="font-semibold text-blue-800 text-sm sm:text-base">{t.priceTrends}</h3>
            <p className="text-xs sm:text-sm text-blue-600 mt-1">{t.priceTrendsDescription}</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <BarChart className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mb-2" />
            <h3 className="font-semibold text-purple-800 text-sm sm:text-base">{t.supplyAnalysis}</h3>
            <p className="text-xs sm:text-sm text-purple-600 mt-1">{t.supplyAnalysisDescription}</p>
          </div>
          
          <div className="bg-orange-50 p-4 rounded-lg sm:col-span-2 lg:col-span-1">
            <PieChart className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 mb-2" />
            <h3 className="font-semibold text-orange-800 text-sm sm:text-base">{t.demandForecast}</h3>
            <p className="text-xs sm:text-sm text-orange-600 mt-1">{t.demandForecastDescription}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-semibold mb-4">{t.popularCropsAnalysis}</h3>
        <div className="space-y-3 sm:space-y-4">
          {[t.wheat, t.rice, t.corn, t.soybeans].map((crop) => (
            <div key={crop} className="flex items-center justify-between p-3 sm:p-4 border rounded-lg">
              <span className="font-medium text-sm sm:text-base">{crop}</span>
              <div className="flex items-center space-x-2 sm:space-x-4">
                <span className="text-green-600 text-sm sm:text-base font-medium">↑ 2.5%</span>
                <button className="text-blue-600 hover:text-blue-800 text-xs sm:text-sm font-medium">
                  {t.viewDetails}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketTrends;