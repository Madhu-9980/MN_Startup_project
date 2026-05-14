import React, { useState } from 'react';
import { Header } from './components/Header';
import { PesticidesCard } from './components/PesticidesCard';
import { CropHealthCard } from './components/CropHealthCard';
import { CropYieldCard } from './components/CropYieldCard';
import { DocumentsCard } from './components/DocumentsCard';
import { MarketPricesCard } from './components/MarketPricesCard';

// Import translation utility
import { useTranslations } from '../../../../utils/translations';

function Dashboard({ onNavigate }) {
  // Get translations based on user's language preference
  const t = useTranslations();

  const [pesticides] = useState([
    { name: 'Neem Oil', status: 'done' },
    { name: 'Pyrethrin', status: 'half' },
    { name: 'Copper Fungicide', status: 'started' },
  ]);

  const [crops] = useState([
    { name: 'Corn', acreage: 3.5 },
    { name: 'Rice', acreage: 2.8 },
    { name: 'Maize', acreage: 2.2 },
    { name: 'Pulses', acreage: 2.5 },
    { name: 'Jower', acreage: 1.5 },
  ]);

  const [documents] = useState([
    { name: 'Land Deed', uploaded: true },
    { name: 'Tax Documents', uploaded: true },
    { name: 'Lease Agreement', uploaded: false },
  ]);

  const [marketPrices] = useState([
    { crop: 'Wheat', location: 'Central Market', price: 2400, quantity: '100 kg' },
    { crop: 'Rice', location: 'East Market', price: 3200, quantity: '100 kg' },
    { crop: 'Corn', location: 'West Market', price: 1800, quantity: '100 kg' },
  ]);
    
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">{t.dashboard}</h1>
      <div className="glass p-4 sm:p-6 rounded-xl">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">{t.welcomeBack}</h2>
        <p className="text-gray-700 mb-4 sm:mb-6">{t.selectOptionMenu}</p>
        <main className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6">
            <div onClick={() => onNavigate('pesticides')} className="cursor-pointer">
              <PesticidesCard pesticides={pesticides} />
            </div>
            <div onClick={() => onNavigate('disease')} className="cursor-pointer">
              <CropHealthCard />
            </div>
            <div onClick={() => onNavigate('crops')} className="cursor-pointer">
              <CropYieldCard crops={crops} />
            </div>
            <div onClick={() => onNavigate('documents')} className="cursor-pointer">
              <DocumentsCard documents={documents} />
            </div>
            <div className="sm:col-span-2">
              <MarketPricesCard marketPrices={marketPrices} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;