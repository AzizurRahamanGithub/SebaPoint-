import React, { createContext, useContext, useEffect, useState } from 'react';
import { clearAuth, getToken, getUser, saveToken, saveUser } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    loadAuth();
  }, []);

  async function loadAuth() {
    const savedToken = await getToken();
    const savedUser = await getUser();
    setToken(savedToken);
    setUser(savedUser);
    setIsReady(true);
  }

  async function handleLogin(access, userData) {
    await saveToken(access);
    await saveUser(userData);
    setToken(access);
    setUser(userData);
  }

  async function handleLogout() {
    await clearAuth();
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isReady,
        isLoggedIn: !!token,
        handleLogin,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
