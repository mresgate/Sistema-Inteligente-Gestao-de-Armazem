
import React from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { LucideIcon } from 'lucide-react';

interface FormFieldProps {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  Icon: LucideIcon;
  disabled?: boolean;
  showToggle?: boolean;
  onToggle?: () => void;
  ToggleIcon?: LucideIcon;
  children?: React.ReactNode;
}

const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  Icon,
  disabled = false,
  showToggle = false,
  onToggle,
  ToggleIcon,
  children
}) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium">{label}</Label>
      <div className="relative">
        <Icon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <Input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`pl-10 ${showToggle ? 'pr-10' : ''} h-12`}
          disabled={disabled}
        />
        {showToggle && ToggleIcon && onToggle && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1 h-10 w-10"
            onClick={onToggle}
            disabled={disabled}
          >
            <ToggleIcon className="h-4 w-4" />
          </Button>
        )}
      </div>
      {children}
    </div>
  );
};

export default FormField;
