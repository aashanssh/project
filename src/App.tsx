import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import SalesEntryForm from './pages/SalesEntryForm';
import LoadWiseList from './pages/LoadWiseList';
import FishBoxSentForm from './pages/FishBoxSentForm';
import FishBoxReceivedForm from './pages/FishBoxReceivedForm';
import MultipleBoxReceiveUpdate from './pages/MultipleBoxReceiveUpdate';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/sales-entry" element={<SalesEntryForm />} />
          <Route path="/load-wise-list" element={<LoadWiseList />} />
          <Route path="/fish-box-sent" element={<FishBoxSentForm />} />
          <Route path="/fish-box-received" element={<FishBoxReceivedForm />} />
          <Route path="/multiple-box-update" element={<MultipleBoxReceiveUpdate />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;