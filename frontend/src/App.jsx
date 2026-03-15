import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SendMoney from './pages/SendMoney.jsx';
import Statement from './pages/Statement.jsx';

function App() {
  const { token } = useContext(AuthContext);

  return (
    <Router>
<div className="App">
        <Routes>
          <Route path="*" element={<Navigate to="/login" />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/" 
            element={token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} 
          />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/sendmoney" element={<ProtectedRoute><SendMoney /></ProtectedRoute>} />
          <Route path="/statement" element={<ProtectedRoute><Statement /></ProtectedRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
