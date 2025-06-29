export interface OnboardingData {
  // Step 1 - Company Info
  companyAddress: string;
  companyPhone: string;
  companyWebsite: string;
  companySize: string;
  
  // Step 2 - User Permissions
  inviteUsers: boolean;
  userEmails: string[];
  roles: string[];
  
  // Step 3 - Modules
  selectedModules: string[];
  
  // Step 4 - Integrations
  selectedIntegrations: string[];
}

export interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Module {
  id: string;
  name: string;
  description: string;
}

export interface Integration {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface CompanySize {
  value: string;
  label: string;
}

export interface UserRole {
  value: string;
  label: string;
} 