
import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { AuthContextType } from '@/types/auth';
import { useAuthActions } from '@/hooks/useAuthActions';
import { mockCompanies } from '@/data/mockAuthData';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const authActions = useAuthActions();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedCompany = localStorage.getItem('company');
    
    if (savedUser) {
      authActions.setUser(JSON.parse(savedUser));
    }
    
    if (savedCompany) {
      authActions.setCompany(JSON.parse(savedCompany));
    }
    
    authActions.setCompanies(mockCompanies);
    authActions.setIsLoading(false);
  }, []);

  const value: AuthContextType = {
    user: authActions.user,
    company: authActions.company,
    companies: authActions.companies,
    isAuthenticated: !!authActions.user,
    isSuperAdmin: authActions.user?.role === 'superadmin',
    isLoading: authActions.isLoading,
    login: authActions.login,
    masterLogin: authActions.masterLogin,
    register: authActions.register,
    logout: authActions.logout,
    updateOnboarding: authActions.updateOnboarding,
    updateCompany: authActions.updateCompany,
    createCompany: authActions.createCompany,
    deleteCompany: authActions.deleteCompany,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
