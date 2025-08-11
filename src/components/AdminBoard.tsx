import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Fish, ChevronDown, Package, TruckIcon, LogOut, User } from 'lucide-react';

const AdminBoard: React.FC = () => {
  const [loadDropdown, setLoadDropdown] = useState(false);
  const [boxDropdown, setBoxDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    navigate('/login');
  };

  const username = localStorage.getItem('username') || 'Admin';

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Fish className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Fishow</h1>
                <p className="text-xs text-gray-500">Popular Fish ERP</p>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="flex items-center space-x-8">
            {/* Home Button */}
            <button
              onClick={() => navigate('/dashboard')}
              className="px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all font-medium"
            >
              Home
            </button>

            {/* Load Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setLoadDropdown(!loadDropdown);
                  setBoxDropdown(false);
                }}
                className="flex items-center space-x-1 px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              >
                <TruckIcon className="w-5 h-5" />
                <span className="font-medium">Load</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {loadDropdown && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <button
                    onClick={() => {
                      navigate('/sales-entry');
                      setLoadDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all"
                  >
                    Sales Entry Form
                  </button>
                  <button
                    onClick={() => {
                      navigate('/load-wise-list');
                      setLoadDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all"
                  >
                    Load Wise List
                  </button>
                </div>
              )}
            </div>

            {/* Box Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setBoxDropdown(!boxDropdown);
                  setLoadDropdown(false);
                }}
                className="flex items-center space-x-1 px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              >
                <Package className="w-5 h-5" />
                <span className="font-medium">Box</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {boxDropdown && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <button
                    onClick={() => {
                      navigate('/fish-box-sent');
                      setBoxDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all"
                  >
                    Fish Box Sent Form
                  </button>
                  <button
                    onClick={() => {
                      navigate('/fish-box-received');
                      setBoxDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all"
                  >
                    Fish Box Received Form
                  </button>
                  <button
                    onClick={() => {
                      navigate('/multiple-box-update');
                      setBoxDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all"
                  >
                    Multiple Box Receive Update Set
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5 text-gray-500" />
              <span className="text-sm text-gray-700">{username}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 px-3 py-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AdminBoard;