import { createContext, useContext, useState, useEffect } from 'react';
import { getToken, setToken, removeToken, isTokenExpired } from '../utils/auth';
import * as api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    const token = getToken();
    if (!token || isTokenExpired(token)) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { data } = await api.getProfile();
      setUser(data);
      setLoading(false);
    } catch (err) {
      if (err.response?.status === 401) {
        removeToken();
        setUser(null);
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.login({ email, password });
    setToken(data.token);
    await loadUser();
  };

  const register = async (name, email, password) => {
    const { data } = await api.register({ name, email, password });
    setToken(data.token);
    await loadUser();
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
