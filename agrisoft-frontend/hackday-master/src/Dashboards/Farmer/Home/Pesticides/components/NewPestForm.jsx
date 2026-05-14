import React, { useState } from 'react';
import { X } from 'lucide-react';

// Import translation utility
import { useTranslations } from '../../../../../utils/translations';

function NewPestForm({ onClose }) {
  // Get translations based on user's language preference
  const t = useTranslations();

  const [formData, setFormData] = useState({
    cropName: '',
    landArea: '',
    diseaseName: '',
    pesticideName: '',
    pesticideQuantity: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose} // Close when clicking on the background
    >
      <div
        className="glass modal-content p-4 sm:p-6 rounded-2xl w-full max-w-sm sm:max-w-md mx-4 shadow-xl"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <div className="flex justify-between items-center pb-3 sm:pb-4 border-b border-gray-200">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-800">{t.addNewPestRecord}</h2>
          <button onClick={onClose} className="hover:bg-gray-100 rounded-full p-1 sm:p-2 transition-colors">
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 pt-3 sm:pt-4">
          <div>
            <label htmlFor="cropName" className="block text-xs sm:text-sm font-medium text-gray-700">
              {t.cropName}
            </label>
            <input
              type="text"
              id="cropName"
              name="cropName"
              value={formData.cropName}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-2 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label htmlFor="landArea" className="block text-xs sm:text-sm font-medium text-gray-700">
              {t.landArea}
            </label>
            <input
              type="text"
              id="landArea"
              name="landArea"
              value={formData.landArea}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-2 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label htmlFor="diseaseName" className="block text-xs sm:text-sm font-medium text-gray-700">
              {t.diseaseName}
            </label>
            <input
              type="text"
              id="diseaseName"
              name="diseaseName"
              value={formData.diseaseName}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-2 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label htmlFor="pesticideName" className="block text-xs sm:text-sm font-medium text-gray-700">
              {t.pesticideName}
            </label>
            <input
              type="text"
              id="pesticideName"
              name="pesticideName"
              value={formData.pesticideName}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-2 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label htmlFor="pesticideQuantity" className="block text-xs sm:text-sm font-medium text-gray-700">
              {t.pesticideQuantity}
            </label>
            <input
              type="text"
              id="pesticideQuantity"
              name="pesticideQuantity"
              value={formData.pesticideQuantity}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-2 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-between space-y-2 sm:space-y-0 sm:space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-3 sm:px-4 py-2 rounded-lg shadow-md text-xs sm:text-sm font-medium text-white bg-red-500 hover:bg-red-600 transition"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="px-3 sm:px-4 py-2 rounded-lg shadow-md text-xs sm:text-sm font-medium text-white bg-green-500 hover:bg-green-600 transition"
            >
              {t.addNewRecord}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NewPestForm;
