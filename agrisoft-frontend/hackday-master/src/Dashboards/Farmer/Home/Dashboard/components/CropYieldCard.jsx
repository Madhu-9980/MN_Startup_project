import React from 'react';
import { Sprout } from 'lucide-react';

// Import translation utility
import { useTranslations } from '../../../../../utils/translations';

export const CropYieldCard = ({ crops }) => {
  // Get translations based on user's language preference
  const t = useTranslations();

  return (
    <div 
      className="glass p-4 sm:p-6 rounded-xl h-full"
      onClick={() => console.log('Crop yield card clicked')}
    >
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className="flex items-center space-x-2">
          <Sprout className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" />
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">{t.myCrops}</h2>
        </div>
      </div>
      <div className="space-y-2 sm:space-y-3 max-h-40 sm:max-h-48 overflow-y-auto">
        {crops.map((crop, index) => (
          <div key={index} className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
            <span className="text-xs sm:text-sm font-medium text-gray-700 truncate">{crop.name}</span>
            <span className="text-xs sm:text-sm text-gray-500 ml-2 whitespace-nowrap">{crop.acreage} {t.acres}</span>
          </div>
        ))}
      </div>
    </div>
  );
};