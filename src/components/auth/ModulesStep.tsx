import React from 'react';
import { Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { OnboardingData, Module } from "./types";

interface ModulesStepProps {
  formData: OnboardingData;
  onInputChange: (field: keyof OnboardingData, value: any) => void;
}

export const ModulesStep: React.FC<ModulesStepProps> = ({ formData, onInputChange }) => {
  const { t } = useLanguage();

  const modules: Module[] = [
    { 
      id: 'inventory', 
      name: t('inventory_management'), 
      description: t('complete_stock_control') 
    },
    { 
      id: 'suppliers', 
      name: t('supplier_management'), 
      description: t('registration_monitoring') 
    },
    { 
      id: 'products', 
      name: t('product_management'), 
      description: t('catalog_specifications') 
    },
    { 
      id: 'locations', 
      name: t('location_management'), 
      description: t('warehouse_organization') 
    },
    { 
      id: 'reports', 
      name: t('advanced_reports'), 
      description: t('analytics_insights') 
    },
    { 
      id: 'barcode', 
      name: t('barcode_scanner'), 
      description: t('automatic_reading') 
    },
  ];

  const toggleModule = (moduleId: string) => {
    const newSelectedModules = formData.selectedModules.includes(moduleId)
      ? formData.selectedModules.filter(id => id !== moduleId)
      : [...formData.selectedModules, moduleId];
    
    onInputChange('selectedModules', newSelectedModules);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600 dark:text-gray-300">
        {t('select_modules_to_activate')}
      </p>
      
      <div className="grid gap-3">
        {modules.map((module) => (
          <div
            key={module.id}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              formData.selectedModules.includes(module.id)
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => toggleModule(module.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium">{module.name}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{module.description}</p>
              </div>
              {formData.selectedModules.includes(module.id) && (
                <Check className="h-5 w-5 text-blue-600" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}; 