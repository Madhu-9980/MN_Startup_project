import React from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from '../../../../../utils/translations';

const NavigationBar = ({ activeTab, setActiveTab }) => {
  const t = useTranslations();
  
  const tabs = [
    { id: 'community', label: t.farmerCommunity },
    { id: 'news', label: t.agriculturalUpdates },
    { id: 'emergency', label: t.veterinaryHelp },
    { id: 'faq', label: t.farmingGuide },
    { id: 'resources', label: t.resources },
  ];

  return (
    <nav className="glass pb-2 rounded-xl">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <div key={tab.id} className="relative flex-shrink-0">
              <button
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap py-3 sm:py-4 px-2 sm:px-4 text-xs sm:text-sm font-medium relative transition-colors ${
                  activeTab === tab.id
                    ? 'text-green-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">
                  {tab.label.split(' ')[0]}
                </span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-green-600 rounded-t"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
