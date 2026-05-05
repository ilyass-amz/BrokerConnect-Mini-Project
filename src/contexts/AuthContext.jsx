import React, { createContext, useContext, useState, useEffect } from 'react';
import { initStorage, getUsers } from '../lib/mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initStorage();
    const savedUser = localStorage.getItem('bc_auth_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = getUsers();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    const found = users.find(u => u.email.toLowerCase() === cleanEmail && u.password_hash === cleanPassword);
    if (found) {
      const { password_hash, ...userWithoutPassword } = found;
      setUser(userWithoutPassword);
      localStorage.setItem('bc_auth_user', JSON.stringify(userWithoutPassword));
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bc_auth_user');
  };

  const updateProfile = (updatedData) => {
    const newUser = { ...user, ...updatedData };
    setUser(newUser);
    localStorage.setItem('bc_auth_user', JSON.stringify(newUser));
  };

  const isAdmin = user?.role === 'admin';
  const isBroker = user?.role === 'broker';
  const isInsurer = user?.role === 'insurer';

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, loading, isAdmin, isBroker, isInsurer }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
