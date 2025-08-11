import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminBoard from '../components/AdminBoard';
import { Eye, FileText } from 'lucide-react';

interface SalesEntry {
  id: string;
  date: string;
  party: string;
  totalBox: string;
  salesman: string;
  items: Array<{
    id: string;
    item: string;
    kg: string;
    rate: string;
    amount: string;
  }>;
  totalAmount: string;
  createdAt: string;
}

const LoadWiseList: React.FC = () => {
  const navigate = useNavigate();
  const [salesEntries, setSalesEntries] = useState<SalesEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<SalesEntry | null>(null);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/login');
    }

    // Load sales entries from localStorage
    const entries = JSON.parse(localStorage.getItem('salesEntries') || '[]');
    setSalesEntries(entries);
  }, [navigate]);

  const viewDetails = (entry: SalesEntry) => {
    setSelectedEntry(entry);
  };

  const closeDetails = () => {
    setSelectedEntry(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminBoard />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Load Wise List</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <FileText className="w-4 h-4" />
              <span>{salesEntries.length} entries found</span>
            </div>
          </div>

          {salesEntries.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No sales entries found.</p>
              <button
                onClick={() => navigate('/sales-entry')}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
              >
                Create First Entry
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Load No</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Date</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Party</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Total Box</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Salesman</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Total Amount</th>
                    <th className="border border-gray-300 px-4 py-3 text-center text-sm font-medium text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {salesEntries.map((entry, index) => (
                    <tr key={entry.id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                        LD{String(index + 1).padStart(3, '0')}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                        {new Date(entry.date).toLocaleDateString()}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                        {entry.party}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                        {entry.totalBox}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                        {entry.salesman}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm font-medium text-gray-900">
                        ₹{entry.totalAmount}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-center">
                        <button
                          onClick={() => viewDetails(entry)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      {selectedEntry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Sales Entry Details</h2>
                <button
                  onClick={closeDetails}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date</label>
                  <p className="text-sm text-gray-900">{new Date(selectedEntry.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Party</label>
                  <p className="text-sm text-gray-900">{selectedEntry.party}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Total Box</label>
                  <p className="text-sm text-gray-900">{selectedEntry.totalBox}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Salesman</label>
                  <p className="text-sm text-gray-900">{selectedEntry.salesman}</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">Item</th>
                      <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">KG</th>
                      <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">Rate</th>
                      <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedEntry.items.map((item) => (
                      <tr key={item.id}>
                        <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">{item.item}</td>
                        <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">{item.kg}</td>
                        <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">₹{item.rate}</td>
                        <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">₹{item.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-gray-50 font-semibold">
                      <td colSpan={3} className="border border-gray-300 px-4 py-2 text-right text-sm">Total Amount:</td>
                      <td className="border border-gray-300 px-4 py-2 text-sm">₹{selectedEntry.totalAmount}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoadWiseList;