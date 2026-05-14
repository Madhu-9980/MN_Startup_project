import React, { useState, useMemo } from 'react';
import { Store, Search, Filter } from 'lucide-react';

// Import translation utility
import { useTranslations } from '../../../../../utils/translations';

export const MarketPricesCard = ({ marketPrices }) => {
  // Get translations based on user's language preference
  const t = useTranslations();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('All');
  const [showFilter, setShowFilter] = useState(false);

  // Get unique locations for dropdown filter
  const locations = useMemo(() => {
    const locs = [...new Set(marketPrices.map((price) => price.location))];
    return [t.all, ...locs];
  }, [marketPrices, t.all]);

  // ✅ Search and filter logic (crop + market name)
  const filteredPrices = marketPrices.filter((price) => {
    const matchesSearch =
      price.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      price.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = filterLocation === t.all || price.location === filterLocation;
    return matchesSearch && matchesLocation;
  });

  return (
    <div className="glass p-4 sm:p-6 rounded-xl">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-2">
          <Store className="h-4 w-4 sm:h-5 sm:w-5 text-indigo-500" />
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">
            <span className="hidden sm:inline">{t.marketPrices} - Latest Updates</span>
            <span className="sm:hidden">{t.marketPrices}</span>
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder={t.search + " by crop or market..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-auto pl-8 pr-4 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <Search className="absolute left-2 top-2.5 h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
          </div>

          {/* Filter Button */}
          <div className="relative">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="flex items-center justify-center space-x-1 px-3 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm hover:bg-gray-50"
            >
              <Filter className="h-3 w-3 sm:h-4 sm:w-4 text-gray-500" />
              <span>{t.filter}</span>
            </button>

            {/* Filter Dropdown */}
            {showFilter && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-2">
                <select
                  value={filterLocation}
                  onChange={(e) => {
                    setFilterLocation(e.target.value);
                    setShowFilter(false);
                  }}
                  className="text-sm border border-gray-300 rounded-md px-2 py-1 w-40 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {locations.map((loc, index) => (
                    <option key={index} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* If no results found */}
      {filteredPrices.length === 0 ? (
        <div className="text-center py-8 text-gray-500 text-sm sm:text-base">
          {t.noDataFound}
        </div>
      ) : (
        <>
          {/* Mobile Card View */}
          <div className="block sm:hidden space-y-3">
            {filteredPrices.map((price, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm">{price.crop}</h3>
                  <span className="text-lg font-bold text-gray-900">₹{price.price}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{price.location}</span>
                  <span>{price.quantity}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-2 sm:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t.crop}</th>
                  <th className="px-2 sm:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t.location}</th>
                  <th className="px-2 sm:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t.price} (₹)</th>
                  <th className="px-2 sm:px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t.quantity}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPrices.map((price, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-2 sm:px-4 py-3 text-xs sm:text-sm text-gray-900">{price.crop}</td>
                    <td className="px-2 sm:px-4 py-3 text-xs sm:text-sm text-gray-500">{price.location}</td>
                    <td className="px-2 sm:px-4 py-3 text-xs sm:text-sm text-gray-900">₹{price.price}</td>
                    <td className="px-2 sm:px-4 py-3 text-xs sm:text-sm text-gray-500">{price.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
