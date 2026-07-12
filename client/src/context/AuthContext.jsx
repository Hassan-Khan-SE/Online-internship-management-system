import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, check if a token exists and restore the session
  useEffect(() => {
    const token = localStorage.getItem('oims_token');
    const storedUser = localStorage.getItem('oims_user');

    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await authService.login({ email, password });
    localStorage.setItem('oims_token', data.token);
    localStorage.setItem('oims_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const register = async (formData) => {
    const { data } = await authService.register(formData);
    localStorage.setItem('oims_token', data.token);
    localStorage.setItem('oims_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('oims_token');
    localStorage.removeItem('oims_user');
    setUser(null);
  };

  // Used by flows (like password reset) that receive a token/user pair
  // directly from an API response instead of going through login().
  const setSession = (userData, token) => {
    localStorage.setItem('oims_token', token);
    localStorage.setItem('oims_user', JSON.stringify(userData));
    setUser(userData);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, setSession }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for consuming auth state anywhere in the app
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
