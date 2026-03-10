import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  const setTokenAndUser = (token, userObj) => {
    // Normalize user object so both `id` and `_id` are available and consistent
    const normalized = Object.assign({}, userObj);
    if (!normalized.id && normalized._id) normalized.id = String(normalized._id);
    if (!normalized._id && normalized.id) normalized._id = String(normalized.id);
    localStorage.setItem('token', token);
    setUser(normalized);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, setTokenAndUser, logout }}>{children}</AuthContext.Provider>;
}
