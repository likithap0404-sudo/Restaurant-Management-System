import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/client';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = localStorage.getItem('rms_token');
    if (!t) return setLoading(false);
    api.get('/auth/me').then((r) => setUser(r.data.user)).catch(() => localStorage.removeItem('rms_token')).finally(() => setLoading(false));
  }, []);
  const login = async (email, password) => { const r = await api.post('/auth/login', { email, password }); localStorage.setItem('rms_token', r.data.token); setUser(r.data.user); return r.data.user; };
  const register = async (p) => { const r = await api.post('/auth/register', p); localStorage.setItem('rms_token', r.data.token); setUser(r.data.user); return r.data.user; };
  const logout = () => { localStorage.removeItem('rms_token'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
