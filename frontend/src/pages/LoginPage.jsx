import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const u = await login(email, password);
      nav(
        u.role === 'admin'
          ? '/admin'
          : u.role === 'kitchen'
          ? '/kitchen'
          : u.role === 'waiter'
          ? '/waiter'
          : '/menu'
      );
    } catch (ex) {
      setErr(ex.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-hero">
      <div className="auth-brand-header">
        <h1 className="auth-script-title">Aadhya&apos;s Dine &amp; Delight</h1>
        <p className="auth-tagline">Fresh Food, Fast Service!</p>
        <div className="auth-pill-row">
          <Link to="/menu">🍔 Order</Link>
          <span>•</span>
          <Link to="/reservations">🍽️ Reserve</Link>
          <span>•</span>
          <Link to="/billing">🧾 Bill</Link>
        </div>
      </div>

      <div className="auth-card auth-card--dark">
        <h2 className="auth-card-title">Restaurant Login</h2>

        {err && <p className="auth-error">{err}</p>}

        <form className="auth-form" onSubmit={submit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="btn auth-submit-btn" type="submit">
            Login
          </button>
        </form>

        <div className="auth-footer">
          <span>
            New user? <Link to="/register">Register</Link>
          </span>
        </div>
      </div>
    </div>
  );
}