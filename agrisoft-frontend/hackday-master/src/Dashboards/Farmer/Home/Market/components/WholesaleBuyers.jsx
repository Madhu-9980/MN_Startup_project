import React from 'react';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const WholesaleBuyers = () => {
  const t = useTranslations();
  
  const buyers = [
    {
      id: 1,
      name: 'Agro Traders Ltd.',
      location: 'Mumbai, Maharashtra',
      crops: ['Wheat', 'Rice', 'Pulses'],
      contact: '+91 98765 43210',
      email: 'contact@agrotraders.com',
      rating: 4.5
    },
    {
      id: 2,
      name: 'Punjab Wholesale Market',
      location: 'Ludhiana, Punjab',
      crops: ['Wheat', 'Cotton', 'Corn'],
      contact: '+91 98765 43211',
      email: 'info@punjabmarket.com',
      rating: 4.8
    },
    {
      id: 3,
      name: 'Gujarat Grain Corporation',
      location: 'Ahmedabad, Gujarat',
      crops: ['Cotton', 'Groundnut', 'Castor'],
      contact: '+91 98765 43212',
      email: 'sales@gujaratgrain.com',
      rating: 4.3
    }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">{t.nearbyWholesaleBuyers}</h2>
        
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          {buyers.map((buyer) => (
            <div key={buyer.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-base sm:text-lg font-semibold pr-2 flex-1">{buyer.name}</h3>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded flex-shrink-0">
                  ★ {buyer.rating}
                </span>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-start text-gray-600 text-sm">
                  <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="break-words">{buyer.location}</span>
                </div>
                
                <div className="flex items-center text-gray-600 text-sm">
                  <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                  <a href={`tel:${buyer.contact}`} className="hover:text-green-600 break-all">
                    {buyer.contact}
                  </a>
                </div>
                
                <div className="flex items-start text-gray-600 text-sm">
                  <Mail className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  <a href={`mailto:${buyer.email}`} className="hover:text-green-600 break-all">
                    {buyer.email}
                  </a>
                </div>
              </div>
              
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">{t.acceptingCrops}:</h4>
                <div className="flex flex-wrap gap-1 sm:gap-2">
                  {buyer.crops.map((crop) => (
                    <span key={crop} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
              
              <button className="mt-4 w-full flex items-center justify-center text-green-600 hover:text-green-700 font-medium py-2 px-4 border border-green-200 rounded-lg hover:bg-green-50 transition-colors text-sm sm:text-base">
                <span>{t.contactBuyer}</span>
                <ExternalLink className="w-4 h-4 ml-1 flex-shrink-0" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-2 text-sm sm:text-base">{t.tipsForContactingBuyers}:</h3>
          <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
            <li>• {t.prepareCropQuality}</li>
            <li>• {t.haveQuantityReady}</li>
            <li>• {t.comparePrices}</li>
            <li>• {t.verifyBuyerCredentials}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WholesaleBuyers;