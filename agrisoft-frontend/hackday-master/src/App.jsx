import React from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Landing from './Landing/landing';
import Authentication from './Landing/Login/Login';
import HelpCenter from './Landing/HelpCenter';
import Report from './Landing/Report';
import Feedback from './Landing/Feedback';
import ComingSoon from './Landing/ComingSoon';
import FarmerHome from './Dashboards/Farmer/Home/FarmerHome';
import FarmerCattle from './Dashboards/Farmer/Cattle/Cattle';
import VetDashboard from './Dashboards/Veterinarian/VetDashboard';
import DairyFarmDashboard from './Dashboards/DairyFarm/DairyDashboards';
import LanguageSetup from './components/LanguageSetup/LanguageSetup';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';




function App() {
  return (
    <Router>
      <Toaster
        position="top-left"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />


      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Authentication />} />
        <Route path="/language-setup" element={<LanguageSetup />} />
        <Route path="/help-center" element={<HelpCenter />} />
        <Route path="/report" element={<Report />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/home" element={<ProtectedRoute><FarmerHome /></ProtectedRoute>} />
        <Route path="/cattle" element={<ProtectedRoute><FarmerCattle /></ProtectedRoute>} />
        <Route path="/vet/*" element={<ProtectedRoute><VetDashboard /></ProtectedRoute>} />
        <Route path="/dairy/*" element={<ProtectedRoute><DairyFarmDashboard /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App