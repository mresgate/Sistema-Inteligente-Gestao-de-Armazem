
import React, { useState } from 'react';
import { useAuth } from "@/contexts/AuthContext";
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import OnboardingWizard from './OnboardingWizard';
import ForgotPasswordForm from './ForgotPasswordForm';

type AuthStep = 'login' | 'register' | 'onboarding' | 'forgot-password';

const AuthFlow: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AuthStep>('login');
  const [showOnboarding, setShowOnboarding] = useState(false);
  
  const { isAuthenticated, user } = useAuth();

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
  const handleRegistrationSuccess = () => setShowOnboarding(true);
  const handleBackToLogin = () => setCurrentStep('login');

  switch (currentStep) {
    case 'login':
      return (
        <LoginForm
          onSwitchToRegister={handleSwitchToRegister}
          onForgotPassword={handleForgotPassword}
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
    
    default:
      return null;
  }
};

export default AuthFlow;
