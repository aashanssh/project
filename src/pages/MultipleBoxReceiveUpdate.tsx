import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminBoard from '../components/AdminBoard';
import { Save } from 'lucide-react';

interface BoxTrackingItem {
  id: string;
  customer: string;
  party: string;
  lastSent: number;
  boxToBeReceived: number;
  rcdBox: number;
  balance: number;
}

const MultipleBoxReceiveUpdate: React.FC = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<BoxTrackingItem[]>([]);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/login');
    }

    // Initialize with sample static data
    const sampleData: BoxTrackingItem[] = [
      {
        id: '1',
        customer: 'John Doe',
        party: 'ABC Fish Market',
        lastSent: 50,
        boxToBeReceived: 45,
        rcdBox: 30,
        balance: 15
      },
      {
        id: '2',
        customer: 'Jane Smith',
        party: 'XYZ Seafood',
        lastSent: 30,
        boxToBeReceived: 28,
        rcdBox: 25,
        balance: 3
      },
      {
        id: '3',
        customer: 'Mike Johnson',
        party: 'Fresh Fish Co',
        lastSent: 75,
        boxToBeReceived: 70,
        rcdBox: 60,
        balance: 10
      },
      {
        id: '4',
        customer: 'Sarah Wilson',
        party: 'Ocean Delights',
        lastSent: 40,
        boxToBeReceived: 38,
        rcdBox: 40,
        balance: -2
      },
      {
        id: '5',
        customer: 'David Brown',
        party: 'Sea Harvest',
        lastSent: 60,
        boxToBeReceived: 55,
        rcdBox: 50,
        balance: 5
      }
    ];

    setItems(sampleData);
  }, [navigate]);

  const updateRcdBox = (id: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, rcdBox: numValue };
        updatedItem.balance = updatedItem.boxToBeReceived - updatedItem.rcdBox;
        return updatedItem;
      }
      return item;
    }));
  };

  const handleSaveChanges = () => {
    console.log('Updated table data:', items);
    alert('Changes saved successfully! Check console for updated data.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminBoard />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Multiple Box Receive Update Set</h1>

          {/* Combined Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Customer</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Party</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Last Sent</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Box to be Received</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">RCD Box</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Balance</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                      {item.customer}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                      {item.party}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                      {item.lastSent}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-900">
                      {item.boxToBeReceived}
                    </td>
                    <td className="border border-gray-300 px-4 py-3" style={{ backgroundColor: '#FFF9E6' }}>
                      <input
                        type="number"
                        value={item.rcdBox}
                        onChange={(e) => updateRcdBox(item.id, e.target.value)}
                        className="w-full px-2 py-1 border-none focus:ring-0 focus:outline-none bg-transparent text-sm"
                        style={{ backgroundColor: 'transparent' }}
                      />
                    </td>
                    <td className={`border border-gray-300 px-4 py-3 text-sm font-medium ${
                      item.balance < 0 ? 'text-red-600' : 
                      item.balance > 0 ? 'text-green-600' : 'text-gray-900'
                    }`}>
                      {item.balance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Save Button */}
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSaveChanges}
              className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>

          {/* Instructions */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-medium text-blue-900 mb-2">Instructions:</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Only the "RCD Box" column (highlighted in yellow) is editable</li>
              <li>• Balance is automatically calculated as (Box to be Received - RCD Box)</li>
              <li>• Positive balance (green) indicates boxes still to be received</li>
              <li>• Negative balance (red) indicates over-received boxes</li>
              <li>• Click "Save Changes" to log updated data to console</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultipleBoxReceiveUpdate;