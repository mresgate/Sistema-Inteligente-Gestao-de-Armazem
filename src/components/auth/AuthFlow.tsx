
import React, { useState } from 'react';
import { useAuth } from "@/contexts/AuthContext";
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import OnboardingWizard from './OnboardingWizard';
import ForgotPasswordForm from './ForgotPasswordForm';
import MasterLoginForm from './MasterLoginForm';
import MasterAdminPanel from '../admin/MasterAdminPanel';

type AuthStep = 'login' | 'register' | 'onboarding' | 'forgot-password' | 'master-login';

const AuthFlow: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AuthStep>('login');
  const [showOnboarding, setShowOnboarding] = useState(false);
  
  const { isAuthenticated, isSuperAdmin } = useAuth();

  // Se o usuário é super admin, mostra o painel master
  if (isAuthenticated && isSuperAdmin) {
    return <MasterAdminPanel />;
  }

  // Se o usuário está autenticado e o onboarding foi concluído, não mostra nada
  if (isAuthenticated && !showOnboarding) {
    return null;
  }

  // Se o usuário acabou de se registrar, mostra o onboarding
  if (showOnboarding) {
    return (
      <OnboardingWizard
        onComplete={() => setShowOnboarding(false)}
      />
    );
  }

  const handleSwitchToRegister = () => setCurrentStep('register');
  const handleSwitchToLogin = () => setCurrentStep('login');
  const handleForgotPassword = () => setCurrentStep('forgot-password');
  const handleMasterLogin = () => setCurrentStep('master-login');
  const handleRegistrationSuccess = () => setShowOnboarding(true);
  const handleBackToLogin = () => setCurrentStep('login');

  switch (currentStep) {
    case 'login':
      return (
        <LoginForm
          onSwitchToRegister={handleSwitchToRegister}
          onForgotPassword={handleForgotPassword}
          onMasterLogin={handleMasterLogin}
        />
      );
    
    case 'register':
      return (
        <RegisterForm
          onSwitchToLogin={handleSwitchToLogin}
          onRegistrationSuccess={handleRegistrationSuccess}
        />
      );
    
    case 'forgot-password':
      return (
        <ForgotPasswordForm
          onBackToLogin={handleBackToLogin}
        />
      );

    case 'master-login':
      return (
        <MasterLoginForm
          onBackToLogin={handleBackToLogin}
        />
      );
    
    default:
      return null;
  }
};

export default AuthFlow;
