import React from 'react';
import { Check, Mail, Zap, Calculator, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { OnboardingData, Integration } from "./types";

interface IntegrationsStepProps {
  formData: OnboardingData;
  onInputChange: (field: keyof OnboardingData, value: any) => void;
}

export const IntegrationsStep: React.FC<IntegrationsStepProps> = ({ formData, onInputChange }) => {
  const { t } = useLanguage();

  const integrations: Integration[] = [
    { 
      id: 'email', 
      name: t('email_marketing'), 
      icon: 'Mail', 
      description: 'Mailchimp, SendGrid' 
    },
    { 
      id: 'automation', 
      name: t('automation'), 
      icon: 'Zap', 
      description: 'Zapier, Make' 
    },
    { 
      id: 'accounting', 
      name: t('accounting'), 
      icon: 'Calculator', 
      description: 'QuickBooks, Sage' 
    },
    { 
      id: 'ecommerce', 
      name: t('ecommerce'), 
      icon: 'Globe', 
      description: 'Shopify, WooCommerce' 
    },
  ];

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Mail':
        return Mail;
      case 'Zap':
        return Zap;
      case 'Calculator':
        return Calculator;
      case 'Globe':
        return Globe;
      default:
        return Mail;
    }
  };

  const toggleIntegration = (integrationId: string) => {
    const newSelectedIntegrations = formData.selectedIntegrations.includes(integrationId)
      ? formData.selectedIntegrations.filter(id => id !== integrationId)
      : [...formData.selectedIntegrations, integrationId];
    
    onInputChange('selectedIntegrations', newSelectedIntegrations);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600 dark:text-gray-300">
        {t('connect_external_services')}
      </p>
      
      <div className="grid gap-3">
        {integrations.map((integration) => {
          const Icon = getIconComponent(integration.icon);
          return (
            <div
              key={integration.id}
              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                formData.selectedIntegrations.includes(integration.id)
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => toggleIntegration(integration.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <Icon className="h-6 w-6 text-gray-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium">{integration.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{integration.description}</p>
                  </div>
                </div>
                {formData.selectedIntegrations.includes(integration.id) && (
                  <Check className="h-5 w-5 text-green-600" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}; 