import React, { useState } from 'react';
import SupportHeader from './components/SupportHeader';
import NavigationBar from './components/NavigationBar';
import CommunitySection from './components/CommunitySection';
import NewsSection from './components/NewsSection';
import EmergencySection from './components/EmergencySection';
import FAQSection from './components/FAQSection';
import ResourcesSection from './components/ResourcesSection';
import { useTranslations } from '../../../../utils/translations';

function Support() {
  const [activeTab, setActiveTab] = useState('community');
  const t = useTranslations();

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'community':
        return <CommunitySection />;
      case 'news':
        return <NewsSection />;
      case 'emergency':
        return <EmergencySection />;
      case 'faq':
        return <FAQSection />;
      case 'resources':
        return <ResourcesSection />;
      default:
        return <CommunitySection />;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">{t.support}</h1>
      
      {/* Gradient Balls - Responsive positioning */}
      <div className="gradient-ball from-green-300 to-green-500 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2" />
      <div className="gradient-ball from-blue-300 to-blue-500 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 left-[65%] top-3/4 -translate-x-1/2 -translate-y-1/2" />
      <div className="gradient-ball from-yellow-300 to-orange-500 w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 right-[5%] top-[15%]" />
      <div className="gradient-ball from-pink-300 to-red-500 w-36 h-36 sm:w-48 sm:h-48 lg:w-56 lg:h-56 left-[25%] bottom-[5%]" />
      <div className="gradient-ball from-teal-300 to-cyan-500 w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 right-[8%] top-[8%]" />
      
      <div className="glass p-4 sm:p-6 rounded-xl relative z-10">
        <div className="">
          <NavigationBar activeTab={activeTab} setActiveTab={setActiveTab} />
          <div className="mt-4 sm:mt-6">
            {renderActiveSection()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Support;