import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminBoard from '../components/AdminBoard';
import { Plus, Trash2, Save } from 'lucide-react';

interface SalesItem {
  id: string;
  customer: string;
  box: string;
  kg: string;
  price: string;
  total: string;
  item: string;
  remark: string;
}

const SalesEntryForm: React.FC = () => {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [party, setParty] = useState('');
  const [totalBox, setTotalBox] = useState('');
  const [salesman, setSalesman] = useState('');
  const [items, setItems] = useState<SalesItem[]>([
    { id: '1', customer: '', box: '', kg: '', price: '', total: '', item: '', remark: '' }
  ]);
  const lastInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [navigate]);

  const addItem = () => {
    const newItem: SalesItem = {
      id: Date.now().toString(),
      customer: '',
      box: '',
      kg: '',
      price: '',
      total: '',
      item: '',
      remark: ''
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof SalesItem, value: string) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        
        // Auto-calculate total when box, kg, or price changes
        if (field === 'box' || field === 'kg' || field === 'price') {
          const box = parseFloat(field === 'box' ? value : updatedItem.box) || 0;
          const kg = parseFloat(field === 'kg' ? value : updatedItem.kg) || 0;
          const price = parseFloat(field === 'price' ? value : updatedItem.price) || 0;
          
          // Use KG if available, otherwise use Box
          const quantity = kg > 0 ? kg : box;
          updatedItem.total = (price * quantity).toFixed(2);
        }
        
        return updatedItem;
      }
      return item;
    }));
  };

  const calculateTotal = () => {
    return items.reduce((total, item) => {
      return total + (parseFloat(item.total) || 0);
    }, 0).toFixed(2);
  };

  const handleKeyDown = (e: React.KeyboardEvent, itemId: string, field: keyof SalesItem) => {
    if (e.key === 'Enter' && field === 'remark') {
      e.preventDefault();
      addItem();
      // Focus on the first field of the new row after a short delay
      setTimeout(() => {
        const newItemId = items[items.length - 1]?.id;
        if (newItemId) {
          const firstInput = document.querySelector(`input[data-item-id="${Date.now()}"][data-field="customer"]`) as HTMLInputElement;
          firstInput?.focus();
        }
      }, 100);
    }
    
    if (e.key === 'Tab' && field === 'box') {
      // Skip KG field on Tab unless user specifically clicks on it
      const kgInput = document.querySelector(`input[data-item-id="${itemId}"][data-field="kg"]`) as HTMLInputElement;
      const priceInput = document.querySelector(`input[data-item-id="${itemId}"][data-field="price"]`) as HTMLInputElement;
      
      if (!e.shiftKey && kgInput && priceInput) {
        e.preventDefault();
        priceInput.focus();
      }
    }
  };

  const handleSave = () => {
    const salesEntry = {
      id: Date.now().toString(),
      date,
      party,
      totalBox,
      salesman,
      items,
      totalAmount: calculateTotal(),
      createdAt: new Date().toISOString()
    };

    // Save to localStorage
    const existingSales = JSON.parse(localStorage.getItem('salesEntries') || '[]');
    existingSales.push(salesEntry);
    localStorage.setItem('salesEntries', JSON.stringify(existingSales));

    alert('Sales entry saved successfully!');
    
    // Reset form
    setDate(new Date().toISOString().split('T')[0]);
    setParty('');
    setTotalBox('');
    setSalesman('');
    setItems([{ id: '1', customer: '', box: '', kg: '', price: '', total: '', item: '', remark: '' }]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminBoard />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Sales Entry Form</h1>

          {/* Header Information */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Party</label>
              <input
                type="text"
                value={party}
                onChange={(e) => setParty(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter party name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Total Box</label>
              <input
                type="number"
                value={totalBox}
                onChange={(e) => setTotalBox(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Salesman</label>
              <input
                type="text"
                value={salesman}
                onChange={(e) => setSalesman(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter salesman name"
              />
            </div>
          </div>

          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">Customer</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">Box</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">KG</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">Price</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">Total</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">Item</th>
                  <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700">Remark</th>
                  <th className="border border-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="text"
                        value={item.customer}
                        onChange={(e) => updateItem(item.id, 'customer', e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, item.id, 'customer')}
                        data-item-id={item.id}
                        data-field="customer"
                        className="w-full px-2 py-1 border-none focus:ring-0 focus:outline-none"
                        placeholder="Customer"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="number"
                        step="1"
                        value={item.box}
                        onChange={(e) => updateItem(item.id, 'box', e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, item.id, 'box')}
                        data-item-id={item.id}
                        data-field="box"
                        className="w-full px-2 py-1 border-none focus:ring-0 focus:outline-none"
                        placeholder="0"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="number"
                        step="0.01"
                        value={item.kg}
                        onChange={(e) => updateItem(item.id, 'kg', e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, item.id, 'kg')}
                        data-item-id={item.id}
                        data-field="kg"
                        className="w-full px-2 py-1 border-none focus:ring-0 focus:outline-none"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="number"
                        step="0.01"
                        value={item.price}
                        onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, item.id, 'price')}
                        data-item-id={item.id}
                        data-field="price"
                        className="w-full px-2 py-1 border-none focus:ring-0 focus:outline-none"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="text"
                        value={item.total}
                        readOnly
                        className="w-full px-2 py-1 border-none focus:ring-0 focus:outline-none bg-gray-50"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="text"
                        value={item.item}
                        onChange={(e) => updateItem(item.id, 'item', e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, item.id, 'item')}
                        data-item-id={item.id}
                        data-field="item"
                        className="w-full px-2 py-1 border-none focus:ring-0 focus:outline-none"
                        placeholder="Item name"
                      />
                    </td>
                    <td className="border border-gray-300 p-2">
                      <input
                        type="text"
                        value={item.remark}
                        onChange={(e) => updateItem(item.id, 'remark', e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, item.id, 'remark')}
                        data-item-id={item.id}
                        data-field="remark"
                        className="w-full px-2 py-1 border-none focus:ring-0 focus:outline-none"
                        placeholder="Remark"
                      />
                    </td>
                    <td className="border border-gray-300 p-2 text-center">
                      <button
                        onClick={() => removeItem(item.id)}
                        disabled={items.length === 1}
                        className="text-red-500 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50 font-semibold">
                  <td colSpan={4} className="border border-gray-300 px-4 py-2 text-right">Total Amount:</td>
                  <td className="border border-gray-300 px-4 py-2">₹{calculateTotal()}</td>
                  <td colSpan={3} className="border border-gray-300 px-4 py-2"></td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center mt-6">
            <button
              onClick={addItem}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>

            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save Entry</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesEntryForm;