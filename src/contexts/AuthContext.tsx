import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'admin' | 'user';
  companyId: string;
}

interface Company {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  primaryColor?: string;
  isActive: boolean;
  plan: 'basic' | 'premium' | 'enterprise';
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  company: Company | null;
  companies: Company[];
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, companySlug?: string) => Promise<void>;
  register: (companyData: RegisterData) => Promise<void>;
  logout: () => void;
  updateOnboarding: (step: number, data: any) => Promise<void>;
}

interface RegisterData {
  companyName: string;
  nif: string;
  adminName: string;
  email: string;
  password: string;
}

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
  const [user, setUser] = useState<User | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data - em produção, isso viria do backend
  const mockCompanies: Company[] = [
    {
      id: '1',
      name: 'TechCorp Solutions',
      slug: 'techcorp',
      logo: '',
      primaryColor: '#3B82F6',
      isActive: true,
      plan: 'enterprise',
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      name: 'Green Industries',
      slug: 'green-industries',
      logo: '',
      primaryColor: '#10B981',
      isActive: true,
      plan: 'premium',
      createdAt: '2024-02-10',
    },
  ];

  useEffect(() => {
    // Verificar se há um usuário logado no localStorage
    const savedUser = localStorage.getItem('user');
    const savedCompany = localStorage.getItem('company');
    
    if (savedUser && savedCompany) {
      setUser(JSON.parse(savedUser));
      setCompany(JSON.parse(savedCompany));
    }
    
    setCompanies(mockCompanies);
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, companySlug?: string) => {
    setIsLoading(true);
    
    // Simular API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock authentication
    const mockUser: User = {
      id: '1',
      name: 'João Silva',
      email: email,
      role: 'admin',
      companyId: '1',
    };
    
    const selectedCompany = mockCompanies.find(c => c.slug === companySlug) || mockCompanies[0];
    
    setUser(mockUser);
    setCompany(selectedCompany);
    
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('company', JSON.stringify(selectedCompany));
    
    setIsLoading(false);
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    
    // Simular API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newCompany: Company = {
      id: Date.now().toString(),
      name: data.companyName,
      slug: data.companyName.toLowerCase().replace(/\s+/g, '-'),
      isActive: true,
      plan: 'basic',
      createdAt: new Date().toISOString().split('T')[0],
    };
    
    const newUser: User = {
      id: Date.now().toString(),
      name: data.adminName,
      email: data.email,
      role: 'admin',
      companyId: newCompany.id,
    };
    
    setUser(newUser);
    setCompany(newCompany);
    setCompanies(prev => [...prev, newCompany]);
    
    localStorage.setItem('user', JSON.stringify(newUser));
    localStorage.setItem('company', JSON.stringify(newCompany));
    
    console.log('Company registered with NIF:', data.nif);
    
    setIsLoading(false);
  };

  const updateOnboarding = async (step: number, data: any) => {
    // Simular salvamento do progresso do onboarding
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Onboarding step ${step} completed:`, data);
  };

  const logout = () => {
    setUser(null);
    setCompany(null);
    localStorage.removeItem('user');
    localStorage.removeItem('company');
  };

  const value: AuthContextType = {
    user,
    company,
    companies,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateOnboarding,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
