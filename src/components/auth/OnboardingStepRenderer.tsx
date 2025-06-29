import * as React from 'react';
import { CompanyInfoStep } from "./CompanyInfoStep";
import { UserPermissionsStep } from "./UserPermissionsStep";
import { ModulesStep } from "./ModulesStep";
import { IntegrationsStep } from "./IntegrationsStep";
import { OnboardingData } from "./types";

interface OnboardingStepRendererProps {
  currentStep: number;
  formData: OnboardingData;
  onInputChange: (field: keyof OnboardingData, value: any) => void;
}

const OnboardingStepRenderer: React.FC<OnboardingStepRendererProps> = ({
  currentStep,
  formData,
  onInputChange
}) => {
  switch (currentStep) {
    case 1:
      return (
        <CompanyInfoStep 
          formData={formData} 
          onInputChange={onInputChange} 
        />
      );
    case 2:
      return (
        <UserPermissionsStep 
          formData={formData} 
          onInputChange={onInputChange} 
        />
      );
    case 3:
      return (
        <ModulesStep 
          formData={formData} 
          onInputChange={onInputChange} 
        />
      );
    case 4:
      return (
        <IntegrationsStep 
          formData={formData} 
          onInputChange={onInputChange} 
        />
      );
    default:
      return null;
  }
};

export default OnboardingStepRenderer; 