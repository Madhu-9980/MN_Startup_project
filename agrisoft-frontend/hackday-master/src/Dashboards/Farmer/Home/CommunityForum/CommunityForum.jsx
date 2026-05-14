import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import { useTranslations } from '../../../../utils/translations';

function CommunityForum() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {selectedCategory && (
          <div className="lg:w-80 flex-shrink-0">
            <Sidebar />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <MainContent 
            selectedCategory={selectedCategory} 
            setSelectedCategory={setSelectedCategory} 
          />
        </div>
      </div>
    </div>
  );
}

export default CommunityForum;