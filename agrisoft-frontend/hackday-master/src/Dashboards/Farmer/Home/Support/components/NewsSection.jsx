import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Leaf, CloudRain } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const NewsSection = () => {
  const t = useTranslations();
  
  const news = [
    {
      title: t.newsLivestockGuidelines,
      date: 'March 15, 2024',
      category: t.animalHealth,
      color: 'bg-red-500',
      icon: <ShieldCheck className="w-4 h-4 text-white" />,
    },
    {
      title: t.newsSustainableDairy,
      date: 'March 10, 2024',
      category: t.bestPractices,
      color: 'bg-blue-500',
      icon: <Leaf className="w-4 h-4 text-white" />,
    },
    {
      title: t.newsWeatherAlert,
      date: 'March 5, 2024',
      category: t.weatherAdvisory,
      color: 'bg-yellow-500',
      icon: <CloudRain className="w-4 h-4 text-white" />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-amber-50 rounded-2xl p-4 sm:p-6 mb-8 sm:mb-12 border-l-4 border-amber-400"
      >
        <div className="flex items-center">
          <div className="min-w-0 flex-1">
            <h3 className="text-base sm:text-lg font-bold text-amber-800">
              {t.weatherAlertHeavyRain}
            </h3>
            <p className="text-amber-600 mt-1 text-sm sm:text-base">
              {t.weatherAlertPrecautions}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {news.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="glass p-4 sm:p-6 rounded-xl cursor-pointer relative hover:shadow-lg transition-all hover:-translate-y-1 group"
            onClick={() => alert(`You clicked on ${item.title}`)}
          >
            <span className={`absolute top-3 sm:top-4 right-3 sm:right-4 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-white px-2 sm:px-3 py-1 rounded-full ${item.color}`}>
              <span className="hidden sm:inline">{item.icon}</span>
              <span className="truncate">{item.category}</span>
            </span>
            
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mt-8 sm:mt-10 group-hover:text-green-600 transition-colors leading-tight pr-2">
              {item.title}
            </h3>
            
            <p className="text-gray-500 text-xs sm:text-sm mt-4 sm:mt-6">{item.date}</p>
          </motion.div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center mt-8 sm:mt-12">
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-sm sm:text-base">
          {t.loadMoreNews}
        </button>
      </div>
    </div>
  );
};

export default NewsSection;
