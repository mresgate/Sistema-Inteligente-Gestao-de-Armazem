import * as React from 'react';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { OnboardingSteps } from "./OnboardingSteps";
import OnboardingStepRenderer from "./OnboardingStepRenderer";
import OnboardingNavigation from "./OnboardingNavigation";
import { OnboardingData, OnboardingStep } from "./types";

interface OnboardingWizardProps {
  onComplete: () => void;
}

const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const { company, updateOnboarding } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();

  const [formData, setFormData] = useState<OnboardingData>({
    // Step 1 - Company Info
    companyAddress: '',
    companyPhone: '',
    companyWebsite: '',
    companySize: '',
    
    // Step 2 - User Permissions
    inviteUsers: false,
    userEmails: [''],
    roles: ['user'],
    
    // Step 3 - Modules
    selectedModules: [],
    
    // Step 4 - Integrations
    selectedIntegrations: [],
  });

  const steps: OnboardingStep[] = [
    {
      id: 1,
      title: t('company_information'),
      description: t('complete_company_data'),
      icon: 'Building2',
    },
    {
      id: 2,
      title: t('user_permissions'),
      description: t('configure_users_permissions'),
      icon: 'Users',
    },
    {
      id: 3,
      title: t('system_modules'),
      description: t('activate_required_features'),
      icon: 'Settings',
    },
    {
      id: 4,
      title: t('integrations'),
      description: t('connect_other_services'),
      icon: 'Link2',
    },
  ];

  const handleInputChange = (field: keyof OnboardingData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = async () => {
    setIsLoading(true);
    
    try {
      await updateOnboarding(currentStep, formData);
      
      if (currentStep < steps.length) {
        setCurrentStep(prev => prev + 1);
      } else {
        toast({
          title: t('configuration_completed'),
          description: t('company_ready_to_use'),
        });
        onComplete();
      }
    } catch (error) {
      toast({
        title: t('error'),
        description: t('error_saving_configuration'),
        variant: "destructive",
      });
    }
    
    setIsLoading(false);
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    if (currentStep < steps.length) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const currentStepData = steps[currentStep - 1];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* Progress Steps */}
        <OnboardingSteps 
          steps={steps} 
          currentStep={currentStep} 
        />

        <Card className="border-0 shadow-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader className="space-y-4 pb-6">
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <div className="h-6 w-6 text-white">
                  {/* Icon will be rendered by OnboardingSteps */}
                </div>
              </div>
            </div>
            <div className="text-center">
              <Badge variant="outline" className="mb-2">
                {t('step')} {currentStep} {t('of')} {steps.length}
              </Badge>
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {currentStepData.title}
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                {currentStepData.description}
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <OnboardingStepRenderer
              currentStep={currentStep}
              formData={formData}
              onInputChange={handleInputChange}
            />

            <OnboardingNavigation
              currentStep={currentStep}
              totalSteps={steps.length}
              isLoading={isLoading}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onSkip={handleSkip}
            />
          </CardContent>
        </Card>

        {/* Company Info */}
        {company && (
          <Card className="border-0 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardContent className="p-4">
              <div className="text-center text-sm text-gray-600 dark:text-gray-300">
                <p className="font-medium">{company.name}</p>
                <p>{company.email}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default OnboardingWizard;
