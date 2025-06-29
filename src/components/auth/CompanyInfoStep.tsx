import React from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import { OnboardingData, CompanySize } from "./types";

interface CompanyInfoStepProps {
  formData: OnboardingData;
  onInputChange: (field: keyof OnboardingData, value: any) => void;
}

export const CompanyInfoStep: React.FC<CompanyInfoStepProps> = ({ formData, onInputChange }) => {
  const { t } = useLanguage();

  const companySizes: CompanySize[] = [
    { value: '1-10', label: t('employees_1_10') },
    { value: '11-50', label: t('employees_11_50') },
    { value: '51-200', label: t('employees_51_200') },
    { value: '201+', label: t('employees_201_plus') },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="address">{t('company_address')}</Label>
        <Input
          id="address"
          placeholder={t('street_number_city')}
          value={formData.companyAddress}
          onChange={(e) => onInputChange('companyAddress', e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">{t('phone')}</Label>
          <Input
            id="phone"
            placeholder="+351 123 456 789"
            value={formData.companyPhone}
            onChange={(e) => onInputChange('companyPhone', e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="website">{t('website')}</Label>
          <Input
            id="website"
            placeholder="www.suaempresa.com"
            value={formData.companyWebsite}
            onChange={(e) => onInputChange('companyWebsite', e.target.value)}
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="size">{t('company_size')}</Label>
        <Select value={formData.companySize} onValueChange={(value) => onInputChange('companySize', value)}>
          <SelectTrigger>
            <SelectValue placeholder={t('select_size')} />
          </SelectTrigger>
          <SelectContent>
            {companySizes.map((size) => (
              <SelectItem key={size.value} value={size.value}>
                {size.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}; 