import React from 'react';
import { AlertTriangle} from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const initialSuggestions = [
  {
    id: 1,
    diseaseName: 'Powdery Mildew',
    urgency: 'medium',
    cropName: 'Tomato',
    landArea: '2 acres',
    pesticideName: 'Sulfur',
    pesticideQuantity: '1.5L',
  },
  {
    id: 2,
    diseaseName: 'Root Rot',
    urgency: 'serious',
    cropName: 'Cotton',
    landArea: '4 acres',
    pesticideName: 'Metalaxyl',
    pesticideQuantity: '2L',
  },
];

function Suggestions() {
  const t = useTranslations();
  const [suggestions, setSuggestions] = React.useState(initialSuggestions);

  const getUrgencyText = (urgency) => {
    switch (urgency) {
      case 'low':
        return t.low;
      case 'medium':
        return t.medium;
      case 'serious':
        return t.serious;
      default:
        return urgency;
    }
  };

  const getUrgencyStyles = (urgency) => {
    switch (urgency) {
      case 'low':
        return 'bg-green-100 text-green-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'serious':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleRemove = (id) => {
    setSuggestions(suggestions.filter((suggestion) => suggestion.id !== id));
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Warning Note */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 sm:p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400" />
          </div>
          <div className="ml-2 sm:ml-3">
            <p className="text-xs sm:text-sm text-yellow-700">
              {t.aiSuggestionsWarning}
            </p>
          </div>
        </div>
      </div>

      {/* Suggestions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className="glass rounded-xl"
          >
            <div className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 sm:mb-0">
                <h3 className="text-base sm:text-lg font-semibold text-green-600 underline mb-2 sm:mb-0">
                  {suggestion.diseaseName}
                </h3>
                {/* Urgency Label with Background Color */}
                <span className={`text-xs font-medium px-2 py-1 rounded-md self-start ${getUrgencyStyles(suggestion.urgency)}`}>
                  {getUrgencyText(suggestion.urgency)}
                </span>
              </div>

              {/* Separator Line */}
              <div className="mt-2 mb-3 sm:mb-4 border-b border-gray-300"></div>

              <dl className="space-y-1.5 sm:space-y-2">
                <div>
                  <dt className="text-xs sm:text-sm font-medium text-gray-500">{t.cropName}</dt>
                  <dd className="text-xs sm:text-sm text-gray-900">{suggestion.cropName}</dd>
                </div>
                <div>
                  <dt className="text-xs sm:text-sm font-medium text-gray-500">{t.landArea}</dt>
                  <dd className="text-xs sm:text-sm text-gray-900">{suggestion.landArea}</dd>
                </div>
                <div>
                  <dt className="text-xs sm:text-sm font-medium text-gray-500">{t.pesticideName}</dt>
                  <dd className="text-xs sm:text-sm text-gray-900">{suggestion.pesticideName}</dd>
                </div>
                <div>
                  <dt className="text-xs sm:text-sm font-medium text-gray-500">{t.pesticideQuantity}</dt>
                  <dd className="text-xs sm:text-sm text-gray-900">{suggestion.pesticideQuantity}</dd>
                </div>
              </dl>

              <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-between space-y-2 sm:space-y-0 sm:space-x-2">
                <button
                  onClick={() => handleRemove(suggestion.id)}
                  className="inline-flex items-center justify-center px-2 sm:px-3 py-1.5 border border-gray-300 shadow-sm text-xs sm:text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  {t.remove}
                </button>
                <button className="inline-flex items-center justify-center px-2 sm:px-3 py-1.5 border border-transparent shadow-sm text-xs sm:text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  {t.addToList}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Suggestions;
