import { useState } from 'react';
import { User, Company, RegisterData } from '@/types/auth';
import { mockCompanies, SUPER_ADMIN_CREDENTIALS } from '@/data/mockAuthData';

export const useAuthActions = () => {
  const [user, setUser] = useState<User | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const masterLogin = async (email: string, password: string) => {
    setIsLoading(true);
    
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
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const selectedCompany = mockCompanies.find(c => c.slug === companySlug) || mockCompanies[0];
      
      const mockUser: User = {
        id: Date.now().toString(),
        name: email.includes('@') ? email.split('@')[0] : 'Usuário Demo',
        email: email,
        role: 'admin',
        companyId: selectedCompany.id,
        nif: selectedCompany.nif,
      };
      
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
    await new Promise(resolve => setTimeout(resolve, 1500));
    const newCompany: Company = {
      id: Date.now().toString(),
      name: data.companyName,
      slug: data.companyName.toLowerCase().replace(/\s+/g, '-'),
      nif: data.nif,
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
      nif: data.nif,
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
    // Limpar dados do usuário e empresa
    setUser(null);
    setCompany(null);
    
    // Limpar localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('company');
    
    console.log('Logout realizado com sucesso');
  };

  return {
    user,
    company,
    companies,
    isLoading,
    setUser,
    setCompany,
    setCompanies,
    setIsLoading,
    masterLogin,
    login,
    register,
    updateOnboarding,
    updateCompany,
    createCompany,
    deleteCompany,
    logout,
  };
};
