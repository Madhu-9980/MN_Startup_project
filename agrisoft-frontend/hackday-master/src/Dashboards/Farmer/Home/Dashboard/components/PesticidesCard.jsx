import React from 'react';
import { ShoppingBag } from 'lucide-react';

// Import translation utility
import { useTranslations } from '../../../../../utils/translations';

const getStatusColor = (status) => {
  switch (status) {
    case 'done':
      return 'bg-green-500';
    case 'half':
      return 'bg-yellow-500';
    case 'started':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};

export const PesticidesCard = ({ pesticides }) => {
  // Get translations based on user's language preference
  const t = useTranslations();

  return (
    <div 
      className="glass p-4 sm:p-6 rounded-xl h-full"
      onClick={() => console.log('Pesticides card clicked')}
    >
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className="flex items-center space-x-2">
          <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 text-purple-500" />
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">{t.pesticides}</h2>
        </div>
      </div>
      <div className="space-y-2 sm:space-y-3">
        {pesticides.map((pesticide, index) => (
          <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-2 sm:p-3 bg-gray-50 rounded-lg space-y-1 sm:space-y-0">
            <span className="text-xs sm:text-sm font-medium text-gray-700">{pesticide.name}</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(pesticide.status)} self-start sm:self-auto`}>
              {pesticide.status === 'done' ? t.done : pesticide.status === 'half' ? t.half : t.started}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};