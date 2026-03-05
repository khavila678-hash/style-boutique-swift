import React, { createContext, useContext, useState } from 'react';
import { User, UserRole } from '@/types';
import { toast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
  isOwner: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo credentials
const DEMO_USERS = [
  { email: 'owner@store.com', password: 'owner123', role: 'owner' as UserRole },
  { email: 'user@store.com', password: 'user123', role: 'user' as UserRole },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: UserRole): boolean => {
    const found = DEMO_USERS.find(u => u.email === email && u.password === password && u.role === role);
    if (found) {
      setUser({ email: found.email, role: found.role });
      toast({ title: 'Welcome back!', description: `Logged in as ${found.role}` });
      return true;
    }
    toast({ title: 'Login failed', description: 'Invalid credentials', variant: 'destructive' });
    return false;
  };

  const logout = () => {
    setUser(null);
    toast({ title: 'Logged out' });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isOwner: user?.role === 'owner' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
