import React from 'react';
import { Upload, Calendar, Truck, CreditCard } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const SellCrops = () => {
  const t = useTranslations();
  
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">{t.sellYourCrops}</h2>
      
      <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center">
            <Upload className="w-6 h-6 sm:w-8 sm:h-8 mx-auto text-gray-400 mb-2" />
            <p className="text-xs sm:text-sm text-gray-600">{t.uploadCropImages}</p>
            <p className="text-xs text-gray-500 mt-1">{t.tapToBrowseFiles}</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.cropName}</label>
              <input 
                type="text" 
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 text-sm sm:text-base py-2 px-3" 
                placeholder={t.cropNamePlaceholder}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.quantityQuintals}</label>
              <input 
                type="number" 
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 text-sm sm:text-base py-2 px-3" 
                placeholder={t.enterQuantity}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.expectedPricePerQuintal}</label>
              <input 
                type="number" 
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 text-sm sm:text-base py-2 px-3" 
                placeholder={t.enterExpectedPrice}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t.location}</label>
              <input 
                type="text" 
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 text-sm sm:text-base py-2 px-3" 
                placeholder={t.cityState}
              />
            </div>
          </div>
        </div>
        
        <div className="space-y-4 sm:space-y-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800 mb-3 text-sm sm:text-base">{t.sellingBenefits}</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-center text-xs sm:text-sm text-green-700">
                <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                <span>{t.flexibleScheduling}</span>
              </li>
              <li className="flex items-center text-xs sm:text-sm text-green-700">
                <Truck className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                <span>{t.transportationSupport}</span>
              </li>
              <li className="flex items-center text-xs sm:text-sm text-green-700">
                <CreditCard className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                <span>{t.securePayments}</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2 text-sm sm:text-base">{t.quickTips}</h4>
            <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
              <li>• {t.uploadClearPhotos}</li>
              <li>• {t.setCompetitivePricing}</li>
              <li>• {t.provideAccurateQuantity}</li>
            </ul>
          </div>
          
          <button className="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base font-medium">
            {t.listCropForSale}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellCrops;