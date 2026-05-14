import React from 'react';
import { Search, Filter, Download, RefreshCw } from 'lucide-react';
import { useTranslations } from '../../../../../utils/translations';

const Filters = ({ onFilterChange }) => {
  const t = useTranslations();
  const [filters, setFilters] = React.useState({
    search: '',
    location: '',
    cropType: '',
    sortBy: '',
  });

  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
      <div className="flex flex-col space-y-4 lg:flex-row lg:space-y-0 lg:space-x-4 lg:items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleChange('search', e.target.value)}
            placeholder={t.searchMarketPlaceholder}
            className="w-full pl-10 pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base"
          />
        </div>
        
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <select
            value={filters.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base min-w-0"
          >
            <option value="">📍 {t.location}</option>
            <option value="maharashtra">{t.maharashtra}</option>
            <option value="punjab">{t.punjab}</option>
            <option value="haryana">{t.haryana}</option>
            <option value="gujarat">{t.gujarat}</option>
            <option value="rajasthan">{t.rajasthan}</option>
          </select>

          <select
            value={filters.cropType}
            onChange={(e) => handleChange('cropType', e.target.value)}
            className="px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base min-w-0"
          >
            <option value="">🌾 {t.type}</option>
            <option value="grains">{t.grains}</option>
            <option value="vegetables">{t.vegetables}</option>
            <option value="fruits">{t.fruits}</option>
            <option value="pulses">{t.pulses}</option>
            <option value="oilseeds">{t.oilseeds}</option>
          </select>

          <select
            value={filters.sortBy}
            onChange={(e) => handleChange('sortBy', e.target.value)}
            className="px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base min-w-0"
          >
            <option value="">💰 {t.sort}</option>
            <option value="low-to-high">{t.lowToHigh}</option>
            <option value="high-to-low">{t.highToLow}</option>
          </select>

          <div className="flex space-x-2 w-full sm:w-auto">
            <button className="flex items-center justify-center space-x-1 px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm sm:text-base flex-1 sm:flex-none min-w-0">
              <Download className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">{t.export}</span>
            </button>
            <button className="flex items-center justify-center space-x-1 px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm sm:text-base flex-1 sm:flex-none min-w-0">
              <RefreshCw className="w-4 h-4 flex-shrink-0" />
              <span className="hidden sm:inline">{t.refresh}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;