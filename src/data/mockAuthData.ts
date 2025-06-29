import { Company } from '@/types/auth';

export const mockCompanies: Company[] = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    slug: 'techcorp',
    nif: '191788597',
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
    nif: '303335394',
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
    nif: '112223334',
    logo: '',
    primaryColor: '#F59E0B',
    isActive: false,
    plan: 'basic',
    createdAt: '2024-03-05',
    adminCount: 1,
    userCount: 3,
  },
];

export const SUPER_ADMIN_CREDENTIALS = {
  email: 'master@admin.com',
  password: 'master123',
};
