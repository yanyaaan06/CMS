'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'pharmacist';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: UserRole) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'admin@yas.com',
    role: 'admin',
    permissions: ['*'], // All permissions
  },
  {
    id: '2',
    name: 'Dr. Williams',
    email: 'doctor@yas.com',
    role: 'doctor',
    permissions: [
      'view:patients',
      'edit:patients',
      'view:medical-records',
      'edit:medical-records',
      'view:appointments',
      'edit:appointments',
      'view:consultations',
      'edit:consultations',
    ],
  },
  {
    id: '3',
    name: 'Nurse Mary',
    email: 'nurse@yas.com',
    role: 'nurse',
    permissions: [
      'view:patients',
      'view:medical-records',
      'view:appointments',
      'edit:appointments',
      'view:queue',
      'edit:queue',
    ],
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // In a real app, check localStorage or session
    // For demo, set default user
    return mockUsers[0];
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // In a real app, this would call an API
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser && password === 'password') {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    if (user.permissions.includes('*')) return true; // Admin has all permissions
    return user.permissions.includes(permission);
  };

  const hasRole = (role: UserRole): boolean => {
    return user?.role === role;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        hasPermission,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
