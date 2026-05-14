import React from 'react';
import { Globe, Video, Code, Calendar, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslations } from '../../../../../utils/translations';

const ResourcesSection = () => {
  const t = useTranslations();
  
  const resources = [
    {
      icon: <Globe className="w-8 h-8 text-white" />,
      title: t.knowledgeBase,
      description: t.knowledgeBaseDesc,
      bg: 'bg-blue-500',
    },
    {
      icon: <Video className="w-8 h-8 text-white" />,
      title: t.videoTutorials,
      description: t.videoTutorialsDesc,
      bg: 'bg-green-500',
    },
    {
      icon: <Code className="w-8 h-8 text-white" />,
      title: t.developerDocumentation,
      description: t.developerDocumentationDesc,
      bg: 'bg-purple-500',
    },
    {
      icon: <Calendar className="w-8 h-8 text-white" />,
      title: t.webinarsWorkshops,
      description: t.webinarsWorkshopsDesc,
      bg: 'bg-red-500',
    },
  ];
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
      <div className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {resources.map((resource, index) => (
          <motion.div
            key={index}
            className={`p-4 sm:p-6 rounded-xl shadow-lg ${resource.bg} text-white transition-transform hover:scale-105 cursor-pointer`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="mb-3 sm:mb-4 flex items-center justify-center">{resource.icon}</div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 text-center leading-tight">
              {resource.title}
            </h3>
            <p className="text-xs sm:text-sm text-center leading-relaxed opacity-90">
              {resource.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Additional Resources Section */}
      <div className="mt-8 sm:mt-12 p-4 sm:p-6 bg-gray-50 rounded-xl">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 text-center">
          {t.needMoreHelp}
        </h3>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors text-sm sm:text-base">
            {t.contactSupport}
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors text-sm sm:text-base">
            {t.scheduleConsultation}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourcesSection;
