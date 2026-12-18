import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MenuPage from './pages/MenuPage';
import ReservationsPage from './pages/ReservationsPage';
import WaiterDashboard from './pages/WaiterDashboard';
import KitchenDashboard from './pages/KitchenDashboard';
import BillingPage from './pages/BillingPage';
import AdminDashboard from './pages/AdminDashboard';

const Guard = ({ roles, children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Navigate to="/menu" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/reservations" element={<ReservationsPage />} />
            <Route
              path="/waiter"
              element={
                <Guard roles={['waiter', 'admin']}>
                  <WaiterDashboard />
                </Guard>
              }
            />
            <Route
              path="/kitchen"
              element={
                <Guard roles={['kitchen', 'admin', 'waiter', 'cashier', 'manager', 'user']}>
                  <KitchenDashboard />
                </Guard>
              }
            />
            <Route
              path="/billing"
              element={
                <Guard roles={['waiter', 'admin', 'kitchen', 'cashier', 'manager', 'user']}>
                  <BillingPage />
                </Guard>
              }
            />
            <Route
              path="/admin"
              element={
                <Guard roles={['admin']}>
                  <AdminDashboard />
                </Guard>
              }
            />
            <Route path="*" element={<Navigate to="/menu" replace />} />
          </Routes>
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
}