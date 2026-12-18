import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/menu">DineFlow RMS</Link>
      </div>

      <div className="nav-links">
        <Link to="/menu">QR Menu</Link>
        <Link to="/reservations">Reservations</Link>
        <Link to="/kitchen">Kitchen / KOT</Link>
        <Link to="/billing">Billing</Link>

        {user ? (
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}