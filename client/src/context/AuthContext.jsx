import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';

// Keeps track of who is logged in, so any page can call useAuth()
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // when the site opens, check if a saved login is still valid
  useEffect(() => {
    if (!localStorage.getItem('token')) {
      setLoading(false);
      return;
    }
    api('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setLoading(false));
  }, []);

  function saveLogin(data) {
    localStorage.setItem('token', data.token);
    setUser(data.user);
  }

  async function login(email, password) {
    saveLogin(await api('/auth/login', { method: 'POST', body: { email, password } }));
  }

  async function register(fields) {
    saveLogin(await api('/auth/register', { method: 'POST', body: fields }));
  }

  function logout() {
    localStorage.removeItem('token');
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
