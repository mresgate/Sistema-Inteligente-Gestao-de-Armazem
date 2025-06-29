export interface User {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'admin' | 'user';
  nif?: string;
  companyId?: string; // Optional for superadmin
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  nif: string;
  logo?: string;
  primaryColor?: string;
  isActive: boolean;
  plan: 'basic' | 'premium' | 'enterprise';
  createdAt: string;
  adminCount?: number;
  userCount?: number;
}

export interface RegisterData {
  companyName: string;
  nif: string;
  adminName: string;
  email: string;
  password: string;
}

export interface AuthContextType {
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
