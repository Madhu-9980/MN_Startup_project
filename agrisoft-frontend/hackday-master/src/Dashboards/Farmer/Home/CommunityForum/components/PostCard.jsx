import React from 'react';
import { MessageSquare, Heart, Share2 } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const PostCard = ({
  title,
  category,
  author,
  date,
  replies,
  likes,
  isPinned,
  tags,
}) => {
  const t = useTranslations();
  
  return (
    <div className="glass p-4 sm:p-6 rounded-xl hover:shadow-lg transition-shadow duration-200 border border-gray-100">
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          <img
            src={author.image}
            alt={author.name}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover flex-shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-medium text-gray-900 text-sm sm:text-base truncate">
              {author.name}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">{date}</p>
          </div>
        </div>
        {isPinned && (
          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium flex-shrink-0 ml-2">
            📌 {t.pinned}
          </span>
        )}
      </div>

      <div className="mb-3 sm:mb-4">
        <h2 className="text-base sm:text-lg font-semibold text-green-700 hover:text-green-800 hover:underline cursor-pointer leading-tight mb-2">
          {title}
        </h2>
        <span className="inline-block px-2 sm:px-3 py-1 bg-green-100 text-green-800 text-xs sm:text-sm rounded-full font-medium">
          {category}
        </span>
      </div>

      <div className="mb-4 flex flex-wrap gap-1 sm:gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-gray-100 hover:bg-gray-200 text-xs sm:text-sm rounded-full cursor-pointer transition-colors duration-150 font-medium text-gray-700"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center text-gray-500">
        <div className="flex items-center space-x-4 sm:space-x-6">
          <button className="flex items-center space-x-1 sm:space-x-2 hover:text-green-600 transition-colors duration-150 text-xs sm:text-sm">
            <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
            <span>{replies}</span>
          </button>
          <button className="flex items-center space-x-1 sm:space-x-2 hover:text-red-500 transition-colors duration-150 text-xs sm:text-sm">
            <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
            <span>{likes}</span>
          </button>
        </div>
        <button className="flex items-center space-x-1 sm:space-x-2 hover:text-blue-600 transition-colors duration-150 text-xs sm:text-sm">
          <Share2 className="h-4 w-4 sm:h-5 sm:w-5" />
          <span className="hidden sm:inline">{t.share}</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;