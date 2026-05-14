import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Users, Tractor, Wheat, Leaf } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const CommunitySection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const t = useTranslations();

  const communities = [
    {
      icon: <Users className="w-6 h-6" />,
      title: t.localFarmersNetwork,
      description: t.localFarmersNetworkDesc,
    },
    {
      icon: <Tractor className="w-6 h-6" />,
      title: t.equipmentExchange,
      description: t.equipmentExchangeDesc,
    },
    {
      icon: <Wheat className="w-6 h-6" />,
      title: t.cropManagement,
      description: t.cropManagementDesc,
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: t.sustainableFarming,
      description: t.sustainableFarmingDesc,
    },
  ];

  const filteredCommunities = communities.filter((community) =>
    community.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    community.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
      <div className="flex flex-col items-center justify-center w-full mb-8 sm:mb-12">
        <div className="relative w-full max-w-2xl">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-600 w-4 h-4 sm:w-5 sm:h-5" />
          <input
            type="text"
            placeholder={t.searchFarmingTopics}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 border-2 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent glass text-sm sm:text-base"
          />
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 lg:grid-cols-2"
      >
        {filteredCommunities.length > 0 ? (
          filteredCommunities.map((community, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group relative overflow-hidden glass rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-4 sm:p-6 lg:p-8">
                <div className="flex items-start space-x-3 sm:space-x-4 lg:space-x-6">
                  <div className="p-2 sm:p-3 bg-green-100 rounded-lg text-green-600 group-hover:scale-110 transition-transform flex-shrink-0">
                    {community.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 leading-tight">
                      {community.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {community.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-1 lg:col-span-2 text-center py-8 sm:py-12">
            <p className="text-gray-500 text-sm sm:text-base">
              {t.noMatchingCommunities}
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default CommunitySection;
