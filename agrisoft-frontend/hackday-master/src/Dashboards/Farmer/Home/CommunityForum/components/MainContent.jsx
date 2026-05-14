import React from 'react';
import CategoryCard from './CategoryCard';
import PostCard from './PostCard';
import { Menu } from "lucide-react";
import { useTranslations } from '../../../../../utils/translations';

const MainContent = ({ selectedCategory, setSelectedCategory }) => {
  const t = useTranslations();

  const CATEGORIES = [
    {
      icon: '📢',
      title: t.generalDiscussions,
      description: t.generalDiscussionsDesc,
      color: 'bg-blue-200',
      postCount: 1234,
    },
    {
      icon: '🌾',
      title: t.cropSoilManagement,
      description: t.cropSoilManagementDesc,
      color: 'bg-green-200',
      postCount: 856,
    },
    {
      icon: '🚜',
      title: t.equipmentTechniques,
      description: t.equipmentTechniquesDesc,
      color: 'bg-yellow-200',
      postCount: 654,
    },
    {
      icon: '🦠',
      title: t.pestDiseaseControl,
      description: t.pestDiseaseControlDesc,
      color: 'bg-red-200',
      postCount: 432,
    },
    {
      icon: '🌧️',
      title: t.weatherClimate,
      description: t.weatherClimateDesc,
      color: 'bg-purple-200',
      postCount: 321,
    },
    {
      icon: '💡',
      title: t.farmingInnovations,
      description: t.farmingInnovationsDesc,
      color: 'bg-orange-100 hover:bg-orange-200',
      postCount: 567,
    },
    {
      icon: '🏆',
      title: t.successStories,
      description: t.successStoriesDesc,
      color: 'bg-indigo-100 hover:bg-indigo-200',
      postCount: 234,
    },
  ];
  const SAMPLE_POSTS = [
    {
      title: t.samplePost1Title,
      category: t.pestControl,
      author: {
        name: "Mallesh",
        image: "https://res.cloudinary.com/doyh3fqr5/image/upload/v1743194163/503e47aa32e5de7e8b4bc5f119ae6e5c_qkcvx7.jpg",
      },
      date: t.hoursAgo.replace('{hours}', '2'),
      replies: 23,
      likes: 45,
      isPinned: true,
      tags: [t.organic, t.tomatoes, t.pestControl],
    },
    {
      title: t.samplePost2Title,
      category: t.innovation,
      author: {
        name: "Hema Latha",
        image: "https://res.cloudinary.com/doyh3fqr5/image/upload/v1743194175/b65c6af8716611ba0ab58f048b5f054a_kf5nlx.jpg",
      },
      date: t.hoursAgo.replace('{hours}', '5'),
      replies: 15,
      likes: 32,
      tags: [t.irrigation, t.waterConservation],
    },
    {
      title: t.samplePost3Title,
      category: t.soilManagement,
      author: {
        name: "Yadhaya",
        image: "https://res.cloudinary.com/doyh3fqr5/image/upload/v1743194179/91ac5704e2eda1ab1f504c7b03a9e455_t4qdyb.jpg",
      },
      date: t.dayAgo,
      replies: 42,
      likes: 67,
      tags: [t.soilHealth, t.testing, t.yield],
    },
  ];
  if (!selectedCategory) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="relative">
          
          
          <div className="lg:ml-0">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">
              {t.welcomeToForum}
            </h2>
            
            <div className="glass p-4 sm:p-6 rounded-xl">
              <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                {t.forumWelcomeMessage}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {CATEGORIES.map((category) => (
                  <CategoryCard
                    key={category.title}
                    {...category}
                    onClick={() => setSelectedCategory(category.title)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-w-0">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
            {selectedCategory}
          </h2>
          <button
            onClick={() => setSelectedCategory(null)}
            className="text-sm sm:text-base text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors self-start sm:self-auto"
          >
            ← {t.backToCategories}
          </button>
        </div>
        
        <div className="space-y-3 sm:space-y-4">
          {SAMPLE_POSTS.map((post, index) => (
            <PostCard key={index} {...post} />
          ))}
        </div>
        
        {/* Load More Button */}
        <div className="mt-6 sm:mt-8 text-center">
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            {t.loadMorePosts}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainContent;