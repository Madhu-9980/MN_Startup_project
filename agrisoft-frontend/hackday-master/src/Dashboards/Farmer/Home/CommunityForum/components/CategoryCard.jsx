import React from 'react';
import { useTranslations } from '../../../../../utils/translations';

const CategoryCard = ({
  icon,
  title,
  description,
  color,
  postCount,
  onClick,
}) => {
  const t = useTranslations();
  
  return (
    <div
      className={`${color} rounded-xl p-4 sm:p-6 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg cursor-pointer border border-transparent hover:border-gray-200`}
      onClick={onClick}
    >
      <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{icon}</div>
      <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800 leading-tight">
        {title}
      </h3>
      <p className="text-xs sm:text-sm opacity-80 mb-3 sm:mb-4 leading-relaxed text-gray-700 line-clamp-2">
        {description}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-xs sm:text-sm font-medium text-gray-800">
          {postCount.toLocaleString()} {t.posts}
        </span>
        <span className="text-xs sm:text-sm bg-white bg-opacity-40 hover:bg-opacity-60 px-2 sm:px-3 py-1 rounded-full font-medium transition-all duration-200">
          {t.view} →
        </span>
      </div>
    </div>
  );
};

export default CategoryCard;