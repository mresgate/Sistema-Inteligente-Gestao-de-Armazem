import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import { OnboardingData, UserRole } from "./types";

interface UserPermissionsStepProps {
  formData: OnboardingData;
  onInputChange: (field: keyof OnboardingData, value: any) => void;
}

export const UserPermissionsStep: React.FC<UserPermissionsStepProps> = ({ formData, onInputChange }) => {
  const { t } = useLanguage();

  const userRoles: UserRole[] = [
    { value: 'admin', label: t('administrator') },
    { value: 'manager', label: t('manager') },
    { value: 'user', label: t('user') },
  ];

  const addUserEmail = () => {
    onInputChange('userEmails', [...formData.userEmails, '']);
    onInputChange('roles', [...formData.roles, 'user']);
  };

  const removeUserEmail = (index: number) => {
    onInputChange('userEmails', formData.userEmails.filter((_, i) => i !== index));
    onInputChange('roles', formData.roles.filter((_, i) => i !== index));
  };

  const updateUserEmail = (index: number, email: string) => {
    const newEmails = [...formData.userEmails];
    newEmails[index] = email;
    onInputChange('userEmails', newEmails);
  };

  const updateUserRole = (index: number, role: string) => {
    const newRoles = [...formData.roles];
    newRoles[index] = role;
    onInputChange('roles', newRoles);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Checkbox
          id="inviteUsers"
          checked={formData.inviteUsers}
          onCheckedChange={(checked) => onInputChange('inviteUsers', checked)}
        />
        <Label htmlFor="inviteUsers">{t('invite_users_now')}</Label>
      </div>
      
      {formData.inviteUsers && (
        <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          {formData.userEmails.map((email, index) => (
            <div key={index} className="grid grid-cols-2 gap-2">
              <Input
                placeholder="email@exemplo.com"
                value={email}
                onChange={(e) => updateUserEmail(index, e.target.value)}
              />
              <div className="flex gap-2">
                <Select value={formData.roles[index]} onValueChange={(value) => updateUserRole(index, value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {userRoles.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {index > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeUserEmail(index)}
                  >
                    ×
                  </Button>
                )}
              </div>
            </div>
          ))}
          
          <Button
            type="button"
            variant="outline"
            onClick={addUserEmail}
            className="w-full"
          >
            + {t('add_user')}
          </Button>
        </div>
      )}
    </div>
  );
}; 