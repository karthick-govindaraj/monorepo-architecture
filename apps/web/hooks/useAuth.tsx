'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import { auth } from '@/lib/auth';

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tokens = auth.getTokens();
    if (tokens) {
      auth.getProfile().then(setUser).catch(() => auth.clearTokens());
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    await auth.login(email, password);
    const profile = await auth.getProfile();
    setUser(profile);
  };

  const register = async (email: string, password: string, name?: string) => {
    await auth.register(email, password, name);
    const profile = await auth.getProfile();
    setUser(profile);
  };

  const logout = async () => {
    await auth.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
