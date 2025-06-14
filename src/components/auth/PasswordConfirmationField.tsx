
import React from 'react';
import FormField from './FormField';
import { Lock, Eye, EyeOff, CheckCircle } from 'lucide-react';

interface PasswordConfirmationFieldProps {
  value: string;
  onChange: (value: string) => void;
  password: string;
  showPassword: boolean;
  onToggleShow: () => void;
  disabled?: boolean;
}

const PasswordConfirmationField: React.FC<PasswordConfirmationFieldProps> = ({
  value,
  onChange,
  password,
  showPassword,
  onToggleShow,
  disabled = false
}) => {
  return (
    <FormField
      id="confirmPassword"
      label="Confirmar Senha"
      type={showPassword ? "text" : "password"}
      placeholder="••••••••"
      value={value}
      onChange={onChange}
      Icon={Lock}
      disabled={disabled}
      showToggle
      onToggle={onToggleShow}
      ToggleIcon={showPassword ? EyeOff : Eye}
    >
      {value && password !== value && (
        <p className="text-xs text-red-600">As senhas não coincidem</p>
      )}
      {value && password === value && (
        <div className="flex items-center text-xs text-green-600">
          <CheckCircle className="h-3 w-3 mr-1" />
          Senhas coincidem
        </div>
      )}
    </FormField>
  );
};

export default PasswordConfirmationField;
