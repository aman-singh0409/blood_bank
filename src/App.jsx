import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// ===== Pages =====
import HomePage from './pages/HomePage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// ===== Dashboard Pages =====
import Donar from './pages/Dashboard/Donar';
import Hospital from './pages/Dashboard/Hospital';
import OrganisationPage from './pages/Dashboard/OrganisationPage';
import Consumer from './pages/Dashboard/Consumer';
import Analytics from './pages/Dashboard/Analytics';
import Donation from './pages/Donation';

// ===== Admin Pages =====
import AdminHome from './pages/admin/AdminHome';
import DonarList from './pages/admin/DonarList';
import HospitalList from './pages/admin/HospitalList';
import OrgList from './pages/admin/OrgList';

function App() {
  return (
    <>
      {/* Global toaster notifications */}
      <Toaster position="top-left" />

      {/* App Routes */}
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* General Home (Organisation Inventory Page) */}
        <Route path="/" element={<HomePage />} />

        {/* Organisation Dashboard */}
        <Route path="/donar" element={<Donar />} />
        <Route path="/hospital" element={<Hospital />} />
        <Route path="/organisation" element={<OrganisationPage />} />
        <Route path="/analytics" element={<Analytics />} />

        {/* Donor Dashboard */}
        <Route path="/donation" element={<Donation />} />

        {/* Hospital Dashboard */}
        <Route path="/consumer" element={<Consumer />} />

        {/* Admin Dashboard */}
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/donar-list" element={<DonarList />} />
        <Route path="/hospital-list" element={<HospitalList />} />
        <Route path="/org-list" element={<OrgList />} />

        {/* Fallback Route */}
        <Route
          path="*"
          element={
            <div className="flex flex-col items-center justify-center h-screen text-gray-700">
              <h1 className="text-3xl font-bold mb-3">404 - Page Not Found</h1>
              <p className="text-gray-500">Please check your URL or return to home.</p>
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default App;
