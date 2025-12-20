import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    // Fetch profile to hydrate user
    (async () => {
      try {
        const profile = await api.get('/api/users/profile');
        setUser(profile);
      } catch (e) {
        console.error('Profile fetch failed:', e.message);
        logout();
      }
    })();
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/api/auth/login', { email, password });
      localStorage.setItem('token', res.token);
      setToken(res.token);
      setUser({ _id: res._id, name: res.name, email: res.email, field: res.field });
      return res;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const res = await api.post('/api/auth/register', payload);
      localStorage.setItem('token', res.token);
      setToken(res.token);
      setUser({ _id: res._id, name: res.name, email: res.email, field: res.field });
      return res;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({ token, user, loading, login, register, logout }), [token, user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
