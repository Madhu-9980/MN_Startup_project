import { Bug } from 'lucide-react';

// Import translation utility
import { useTranslations } from '../../../../../utils/translations';

export const CropHealthCard = () => {
  // Get translations based on user's language preference
  const t = useTranslations();

  return (
    <div 
      className="glass p-4 sm:p-6 rounded-xl h-full"
      onClick={() => console.log('Crop health card clicked')}
    >
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className="flex items-center space-x-2">
          <Bug className="h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">
            <span className="hidden sm:inline">{t.cropHealth} ({t.diseaseDetectionShort})</span>
            <span className="sm:hidden">{t.diseaseDetectionShort}</span>
          </h2>
        </div>
      </div>
      <div className="p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
        <div className="flex items-center space-x-2">
          <div className="h-2 w-2 sm:h-3 sm:w-3 rounded-full bg-green-500"></div>
          <span className="text-xs sm:text-sm font-medium text-green-700">{t.allCropsHealthy}</span>
        </div>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-green-600">
          {t.noDiseases}
        </p>
      </div>
    </div>
  );
};