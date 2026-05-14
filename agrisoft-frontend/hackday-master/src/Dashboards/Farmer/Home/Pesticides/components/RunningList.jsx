import React, { useState } from 'react';
import { useTranslations } from '../../../../../utils/translations';

const initialRecords = [
  {
    id: 1,
    cropName: 'Wheat',
    landArea: '5 acres',
    diseaseName: 'Leaf Rust',
    pesticideName: 'Propiconazole',
    pesticideQuantity: '2L',
    status: 'started',
  },
  {
    id: 2,
    cropName: 'Rice',
    landArea: '3 acres',
    diseaseName: 'Blast',
    pesticideName: 'Tricyclazole',
    pesticideQuantity: '1.5L',
    status: 'half-done',
  },
];

function RunningList({ searchQuery, statusFilter }) {
  const t = useTranslations();
  const [records, setRecords] = useState(initialRecords);

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      searchQuery === '' ||
      record.cropName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.diseaseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.pesticideName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (id, newStatus) => {
    setRecords(
      records.map((record) =>
        record.id === id ? { ...record, status: newStatus } : record
      )
    );
  };

  const handleComplete = (id) => {
    setRecords(records.filter((record) => record.id !== id));
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'done':
        return t.done;
      case 'half-done':
        return t.halfDone;
      case 'started':
        return t.started;
      default:
        return status;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'done':
        return 'bg-green-100 text-green-800';
      case 'half-done':
        return 'bg-yellow-100 text-yellow-800';
      case 'started':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Mobile Card View */}
      <div className="block md:hidden">
        {filteredRecords.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            {t.noRecordsFound}
          </div>
        ) : (
          <div className="space-y-4 p-4">
            {filteredRecords.map((record) => (
              <div key={record.id} className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-gray-900 text-sm">{record.cropName}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                    {getStatusText(record.status)}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="font-medium text-gray-500">{t.landArea}:</span>
                    <p className="text-gray-900">{record.landArea}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-500">{t.diseaseName}:</span>
                    <p className="text-gray-900">{record.diseaseName}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-500">{t.pesticideName}:</span>
                    <p className="text-gray-900">{record.pesticideName}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-500">{t.pesticideQuantity}:</span>
                    <p className="text-gray-900">{record.pesticideQuantity}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                  <select
                    value={record.status}
                    onChange={(e) => handleStatusChange(record.id, e.target.value)}
                    className={`text-xs px-2 py-1 rounded-full border-0 ${getStatusColor(record.status)}`}
                  >
                    <option value="started">{t.started}</option>
                    <option value="half-done">{t.halfDone}</option>
                    <option value="done">{t.done}</option>
                  </select>
                  <button
                    onClick={() => handleComplete(record.id)}
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
                      record.status === 'done'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {record.status === 'done' ? t.completed : t.pending}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t.cropName}
              </th>
              <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t.landArea}
              </th>
              <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t.diseaseName}
              </th>
              <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t.pesticideName}
              </th>
              <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t.pesticideQuantity}
              </th>
              <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t.status}
              </th>
              <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t.action}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredRecords.map((record) => (
              <tr key={record.id}>
                <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900">
                  {record.cropName}
                </td>
                <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900">
                  {record.landArea}
                </td>
                <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900">
                  {record.diseaseName}
                </td>
                <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900">
                  {record.pesticideName}
                </td>
                <td className="px-3 lg:px-6 py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900">
                  {record.pesticideQuantity}
                </td>
                <td className="px-3 lg:px-6 py-4 whitespace-nowrap">
                  <select
                    value={record.status}
                    onChange={(e) => handleStatusChange(record.id, e.target.value)}
                    className={`rounded-full px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium ${getStatusColor(
                      record.status
                    )}`}
                  >
                    <option value="started">{t.started}</option>
                    <option value="half-done">{t.halfDone}</option>
                    <option value="done">{t.done}</option>
                  </select>
                </td>
                <td className="px-3 lg:px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => handleComplete(record.id)}
                    className={`rounded-full px-2 sm:px-4 py-1 text-xs sm:text-sm font-medium ${
                      record.status === 'done'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {record.status === 'done' ? t.completed : t.pending}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RunningList;
