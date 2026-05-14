import { Calendar, TrendingUp, Tag } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const Sidebar = () => {
  const t = useTranslations();
  
  return (
    <div className="hidden lg:block glass p-4 sm:p-6 rounded-xl m-2 sm:m-4 lg:m-5 max-w-xs">
      <div className="space-y-4 sm:space-y-6">
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base flex items-center">
            🔖 <span className="ml-2">{t.categories}</span>
          </h3>
          <select className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base">
            <option>{t.allCategories}</option>
            <option>{t.cropManagement}</option>
            <option>{t.soilHealth}</option>
            <option>{t.pestControl}</option>
            <option>{t.equipment}</option>
            <option>{t.weatherUpdates}</option>
            <option>{t.successStories}</option>
          </select>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base flex items-center">
            <Calendar className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            {t.sortByDate}
          </h3>
          <div className="space-y-1 sm:space-y-2">
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base text-gray-700 hover:text-gray-900">
              {t.latestPosts}
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base text-gray-700 hover:text-gray-900">
              {t.oldestFirst}
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base text-gray-700 hover:text-gray-900">
              {t.mostPopular}
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base flex items-center">
            <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            {t.trendingTopics}
          </h3>
          <label className="flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="rounded text-green-600 focus:ring-green-500 border-gray-300" 
            />
            <span className="ml-2 text-xs sm:text-sm text-gray-700">{t.showTrendingFirst}</span>
          </label>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base flex items-center">
            <Tag className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            {t.popularTags}
          </h3>
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {[t.organic, t.irrigation, t.seeds, t.market, t.harvest, t.technology].map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 hover:bg-green-100 text-xs sm:text-sm rounded-full cursor-pointer transition-colors duration-150 text-gray-700 hover:text-green-800 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">
            📊 {t.forumStats}
          </h3>
          <div className="space-y-2 text-xs sm:text-sm text-gray-600">
            <div className="flex justify-between">
              <span>{t.totalPosts}:</span>
              <span className="font-medium">3,547</span>
            </div>
            <div className="flex justify-between">
              <span>{t.activeUsers}:</span>
              <span className="font-medium">1,234</span>
            </div>
            <div className="flex justify-between">
              <span>{t.todaysPosts}:</span>
              <span className="font-medium text-green-600">42</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;