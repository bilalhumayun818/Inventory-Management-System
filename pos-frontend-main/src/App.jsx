import React, { useEffect, useState } from 'react';
import { Route, BrowserRouter as Router, Routes, useLocation } from 'react-router-dom';
import AdminLogin from './components/form/AdminLogin';
import InvestmentName from './components/dashboard/InvestmentName';
import DashBoard from './components/dashboard/Dashboard';
import SplashScreen from './components/SplashScreen';
import ForgetPassword from './components/form/ForgetPassword';
import EnterOtp from './components/form/EnterOtp';
import EnterNewPassword from './components/form/EnterNewPassword';

// Custom wrapper to use hooks like useLocation outside <Router>
function AppRoutes() {
  const [showSplash, setShowSplash] = useState(true);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/') {
      const timer = setTimeout(() => setShowSplash(false), 3000); // Show splash for 3 seconds
      return () => clearTimeout(timer);
    } else {
      setShowSplash(false); // Don't show splash on any other route
    }
  }, [location.pathname]);

  return (
    <>
      {showSplash && location.pathname === '/' ? (
        <SplashScreen />
      ) : (
        <Routes>
          <Route path="/" element={<AdminLogin />} />
          <Route path='/forgot-password' element={<ForgetPassword/>}></Route>
          <Route path='/enter-otp' element={<EnterOtp/>}></Route>
          <Route path='/enter-new-password' element={<EnterNewPassword/>}></Route>
          <Route path="/dashboard/*" element={<DashBoard />} />
          <Route path="/ele" element={<InvestmentName />} />
        </Routes>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
