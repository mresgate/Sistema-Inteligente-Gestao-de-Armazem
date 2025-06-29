import { User } from '@/types/auth';

export interface AdminCompany {
  id: string;
  name: string;
  nif: string;
  createdAt: string;
  active: boolean;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  companyName: string;
  role: string;
  active: boolean;
  nif: string;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
}

export const mockAdminCompanies: AdminCompany[] = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    nif: '123456789',
    createdAt: '2024-01-15T10:30:00Z',
    active: true,
  },
  {
    id: '2',
    name: 'Green Industries',
    nif: '987654321',
    createdAt: '2024-02-10T14:20:00Z',
    active: true,
  },
  {
    id: '3',
    name: 'StartupXYZ',
    nif: '112223334',
    createdAt: '2024-03-05T09:15:00Z',
    active: false,
  },
  {
    id: '4',
    name: 'Global Retail',
    nif: '556667778',
    createdAt: '2024-04-12T16:45:00Z',
    active: true,
  },
];

export const mockAdminUsers: AdminUser[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@techcorp.com',
    companyName: 'TechCorp Solutions',
    role: 'admin',
    active: true,
    nif: '191788597',
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria@green.com',
    companyName: 'Green Industries',
    role: 'admin',
    active: true,
    nif: '303335394',
  },
  {
    id: '3',
    name: 'Pedro Costa',
    email: 'pedro@startupxyz.com',
    companyName: 'StartupXYZ',
    role: 'user',
    active: false,
    nif: '112223334',
  },
  {
    id: '4',
    name: 'Ana Oliveira',
    email: 'ana@global.com',
    companyName: 'Global Retail',
    role: 'user',
    active: true,
    nif: '556667778',
  },
  {
    id: '5',
    name: 'Carlos Ferreira',
    email: 'carlos@techcorp.com',
    companyName: 'TechCorp Solutions',
    role: 'user',
    active: true,
    nif: '191788597',
  },
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: '1',
    user: 'João Silva',
    action: 'criou um novo produto',
    timestamp: '2024-05-15T10:30:00Z',
  },
  {
    id: '2',
    user: 'Maria Santos',
    action: 'atualizou configurações da empresa',
    timestamp: '2024-05-15T09:15:00Z',
  },
  {
    id: '3',
    user: 'Pedro Costa',
    action: 'fez login no sistema',
    timestamp: '2024-05-15T08:45:00Z',
  },
  {
    id: '4',
    user: 'Ana Oliveira',
    action: 'exportou relatório fiscal',
    timestamp: '2024-05-14T16:20:00Z',
  },
  {
    id: '5',
    user: 'Carlos Ferreira',
    action: 'adicionou novo fornecedor',
    timestamp: '2024-05-14T14:30:00Z',
  },
  {
    id: '6',
    user: 'João Silva',
    action: 'realizou contagem de inventário',
    timestamp: '2024-05-14T11:15:00Z',
  },
  {
    id: '7',
    user: 'Maria Santos',
    action: 'configurou integração com ERP',
    timestamp: '2024-05-13T15:45:00Z',
  },
  {
    id: '8',
    user: 'Pedro Costa',
    action: 'fez logout do sistema',
    timestamp: '2024-05-13T12:30:00Z',
  },
]; 