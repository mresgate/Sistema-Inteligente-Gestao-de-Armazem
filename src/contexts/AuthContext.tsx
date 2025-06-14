import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'admin' | 'user';
  companyId?: string; // Optional for superadmin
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
  adminCount?: number;
  userCount?: number;
}

interface AuthContextType {
  user: User | null;
  company: Company | null;
  companies: Company[];
  isAuthenticated: boolean;
  isLoading: boolean;
  isSuperAdmin: boolean;
  login: (email: string, password: string, companySlug?: string) => Promise<void>;
  masterLogin: (email: string, password: string) => Promise<void>;
  register: (companyData: RegisterData) => Promise<void>;
  logout: () => void;
  updateOnboarding: (step: number, data: any) => Promise<void>;
  updateCompany: (companyId: string, data: Partial<Company>) => Promise<void>;
  createCompany: (data: Omit<Company, 'id' | 'createdAt'>) => Promise<void>;
  deleteCompany: (companyId: string) => Promise<void>;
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
      adminCount: 2,
      userCount: 25,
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
      adminCount: 1,
      userCount: 12,
    },
    {
      id: '3',
      name: 'StartupXYZ',
      slug: 'startupxyz',
      logo: '',
      primaryColor: '#F59E0B',
      isActive: false,
      plan: 'basic',
      createdAt: '2024-03-05',
      adminCount: 1,
      userCount: 3,
    },
  ];

  // Credenciais do super admin
  const SUPER_ADMIN_CREDENTIALS = {
    email: 'master@admin.com',
    password: 'master123',
  };

  useEffect(() => {
    // Verificar se há um usuário logado no localStorage
    const savedUser = localStorage.getItem('user');
    const savedCompany = localStorage.getItem('company');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedCompany) {
      setCompany(JSON.parse(savedCompany));
    }
    
    setCompanies(mockCompanies);
    setIsLoading(false);
  }, []);

  const masterLogin = async (email: string, password: string) => {
    setIsLoading(true);
    
    // Simular API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email === SUPER_ADMIN_CREDENTIALS.email && password === SUPER_ADMIN_CREDENTIALS.password) {
      const superAdmin: User = {
        id: 'super-admin-1',
        name: 'Master Administrator',
        email: email,
        role: 'superadmin',
      };
      
      setUser(superAdmin);
      setCompany(null);
      
      localStorage.setItem('user', JSON.stringify(superAdmin));
      localStorage.removeItem('company');
    } else {
      throw new Error('Credenciais de master admin inválidas');
    }
    
    setIsLoading(false);
  };

  const login = async (email: string, password: string, companySlug?: string) => {
    setIsLoading(true);
    
    try {
      // Simular API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Sistema de demonstração - sempre permite login
      const mockUser: User = {
        id: Date.now().toString(),
        name: email.includes('@') ? email.split('@')[0] : 'Usuário Demo',
        email: email,
        role: 'admin',
        companyId: '1',
      };
      
      const selectedCompany = mockCompanies.find(c => c.slug === companySlug) || mockCompanies[0];
      
      setUser(mockUser);
      setCompany(selectedCompany);
      
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('company', JSON.stringify(selectedCompany));
      
      console.log('Login bem-sucedido:', { user: mockUser, company: selectedCompany });
      
    } catch (error) {
      console.error('Erro no login:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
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
      adminCount: 1,
      userCount: 1,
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
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Onboarding step ${step} completed:`, data);
  };

  const updateCompany = async (companyId: string, data: Partial<Company>) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    setCompanies(prev => prev.map(company => 
      company.id === companyId ? { ...company, ...data } : company
    ));
  };

  const createCompany = async (data: Omit<Company, 'id' | 'createdAt'>) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newCompany: Company = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCompanies(prev => [...prev, newCompany]);
  };

  const deleteCompany = async (companyId: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    setCompanies(prev => prev.filter(company => company.id !== companyId));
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
    isSuperAdmin: user?.role === 'superadmin',
    isLoading,
    login,
    masterLogin,
    register,
    logout,
    updateOnboarding,
    updateCompany,
    createCompany,
    deleteCompany,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
