import React from 'react';
import { FileText, AlertCircle, Download, ChevronRight } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const GovernmentSchemes = () => {
  const t = useTranslations();
  
  const schemes = [
    {
      id: 1,
      name: 'PM-KISAN',
      description: 'Direct income support of ₹6000 per year to farmer families',
      deadline: '2024-12-31',
      status: 'Active',
      category: 'Income Support'
    },
    {
      id: 2,
      name: 'Crop Insurance Scheme',
      description: 'Protection against crop failure due to natural calamities',
      deadline: '2024-06-30',
      status: 'Active',
      category: 'Insurance'
    },
    {
      id: 3,
      name: 'Soil Health Card Scheme',
      description: 'Free soil testing and health card distribution to farmers',
      deadline: '2024-08-15',
      status: 'Active',
      category: 'Soil Health'
    },
    {
      id: 4,
      name: 'Pradhan Mantri Fasal Bima Yojana',
      description: 'Comprehensive crop insurance with low premium rates',
      deadline: '2024-07-31',
      status: 'Active',
      category: 'Insurance'
    }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">{t.governmentSchemesAnnouncements}</h2>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4 sm:mb-6">
          <div className="flex items-start">
            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 mt-0.5 mr-2 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-yellow-800 text-sm sm:text-base">{t.importantUpdate}</h3>
              <p className="text-xs sm:text-sm text-yellow-700 mt-1">
                {t.newMSPRatesAnnounced}
              </p>
            </div>
          </div>
        </div>
        
        <div className="space-y-3 sm:space-y-4">
          {schemes.map((scheme) => (
            <div key={scheme.id} className="border rounded-lg p-3 sm:p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start flex-1 min-w-0">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-1 mr-2 sm:mr-3 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 text-sm sm:text-base">{scheme.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 pr-2">{scheme.description}</p>
                    <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0">
                      <span className="text-xs text-gray-500">
                        {t.deadline}: {new Date(scheme.deadline).toLocaleDateString()}
                      </span>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">
                          {scheme.status}
                        </span>
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">
                          {scheme.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1 sm:space-x-2 ml-2 flex-shrink-0">
                  <button className="text-gray-600 hover:text-gray-800 p-1" title="Download">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="text-green-600 hover:text-green-700 p-1" title="View Details">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <h3 className="font-semibold text-green-800 mb-2 text-sm sm:text-base">{t.howToApply}:</h3>
          <ul className="text-xs sm:text-sm text-green-700 space-y-1">
            <li>• {t.visitNearestCSC}</li>
            <li>• {t.carryRequiredDocuments}</li>
            <li>• {t.submitApplicationDeadline}</li>
            <li>• {t.trackApplicationOnline}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GovernmentSchemes;