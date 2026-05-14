import React, { useState } from 'react';
import { BarChart3, Box, MapPin, Bell, Building2 } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const Header = ({ onNavChange }) => {
  const t = useTranslations();
  const [activeSection, setActiveSection] = useState('market-prices');

  const navItems = [
    { id: 'market-prices', icon: <BarChart3 className="w-5 h-5" />, label: t.marketPrices },
    { id: 'sell-crops', icon: <Box className="w-5 h-5" />, label: t.sellCrops },
    { id: 'market-trends', icon: <MapPin className="w-5 h-5" />, label: t.marketTrendsAnalysis },
    { id: 'wholesale-buyers', icon: <Building2 className="w-5 h-5" />, label: t.nearbyWholesaleBuyers },
    { id: 'government-schemes', icon: <Bell className="w-5 h-5" />, label: t.governmentSchemes },
  ];

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    onNavChange(sectionId);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Gradient Balls */}
      <div className="gradient-ball from-green-300 to-green-500 w-96 h-96 left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2" />
      <div className="gradient-ball from-blue-300 to-blue-500 w-96 h-96 left-[65%] top-3/4 -translate-x-1/2 -translate-y-1/2" />
      <div className="gradient-ball from-yellow-300 to-orange-500 w-48 h-48 right-[5%] top-[15%]" />
      <div className="gradient-ball from-pink-300 to-red-500 w-56 h-56 left-[25%] bottom-[5%]" />
      <div className="gradient-ball from-teal-300 to-cyan-500 w-72 h-72 right-[8%] top-[8%]" />
      
      <header>
        {/* Content */}
        <div className="relative z-10">
          <div className="items-center mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 sm:mb-6">{t.kisanMarketDashboard}</h1>
            <p className="mt-1 text-sm sm:text-base text-gray-800">
              {t.marketDashboardDescription}
            </p>
          </div>
        </div>

        <nav className="glass p-4 sm:p-6 rounded-xl overflow-x-auto">
          <div className="flex space-x-2 sm:space-x-4 lg:space-x-8 min-w-max">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center space-x-1 sm:space-x-2 px-2 sm:px-3 py-2 rounded-md transition-colors whitespace-nowrap text-xs sm:text-sm lg:text-base ${
                  activeSection === item.id
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                <span className="hidden sm:inline lg:inline">{item.label}</span>
                <span className="sm:hidden">
                  {item.label.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Header;
