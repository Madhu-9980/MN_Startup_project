import React from 'react';
import { FileText, Download } from 'lucide-react';

// Import translation utility
import { useTranslations } from '../../../../../utils/translations';

export const DocumentsCard = ({ documents }) => {
  // Get translations based on user's language preference
  const t = useTranslations();

  return (
    <div 
      className="glass p-4 sm:p-6 rounded-xl h-full"
      onClick={() => console.log('Documents card clicked')}
    >
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className="flex items-center space-x-2">
          <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500" />
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">{t.documents}</h2>
        </div>
      </div>
      <div className="space-y-2 sm:space-y-3">
        {documents.map((doc, index) => (
          <div key={index} className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2 flex-1 min-w-0">
              <div className={`h-2 w-2 rounded-full flex-shrink-0 ${doc.uploaded ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              <span className="text-xs sm:text-sm font-medium text-gray-700 truncate">{doc.name}</span>
            </div>
            <button 
              className="text-blue-500 hover:text-blue-600 ml-2 flex-shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                console.log(`Download ${doc.name}`);
              }}
            >
              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};