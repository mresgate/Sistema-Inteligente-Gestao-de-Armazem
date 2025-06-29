import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff, Building2, User, Mail, Lock, Loader2, FileText } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import FormField from './FormField';
import PasswordStrengthIndicator from './PasswordStrengthIndicator';
import PasswordConfirmationField from './PasswordConfirmationField';
import { calculatePasswordStrength, validateRegistrationForm, FormData } from '@/utils/formValidation';
import { useLanguage } from "@/contexts/LanguageContext";

interface RegisterFormProps {
  onSwitchToLogin: () => void;
  onRegistrationSuccess: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin, onRegistrationSuccess }) => {
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    nif: '',
    adminName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  
  const { register, isLoading } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { [key: string]: string } = {};
    if (!formData.companyName) newErrors.companyName = t('fill_required_field');
    if (!formData.nif) newErrors.nif = t('fill_required_field');
    if (!formData.adminName) newErrors.adminName = t('fill_required_field');
    if (!formData.email) newErrors.email = t('fill_required_field');
    if (!formData.password) newErrors.password = t('fill_required_field');
    if (!formData.confirmPassword) newErrors.confirmPassword = t('fill_required_field');
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    
    const validationError = validateRegistrationForm(formData, passwordStrength, acceptTerms);
    if (validationError) {
      toast({
        title: validationError.title,
        description: validationError.description,
        variant: "destructive",
      });
      return;
    }

    try {
      await register({
        companyName: formData.companyName,
        nif: formData.nif,
        adminName: formData.adminName,
        email: formData.email,
        password: formData.password,
      });
      
      toast({
        title: "Conta criada com sucesso!",
        description: "Bem-vindo! Vamos configurar sua empresa.",
      });
      
      onRegistrationSuccess();
    } catch (error) {
      toast({
        title: "Erro no registo",
        description: "Ocorreu um erro ao criar a conta. Tente novamente.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="w-full max-w-md space-y-6">
        <Card className="border-0 shadow-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader className="space-y-4 pb-6">
            <div className="flex justify-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-blue-600 rounded-xl flex items-center justify-center">
                <Building2 className="h-6 w-6 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Criar Conta
            </CardTitle>
            <CardDescription className="text-center text-gray-600 dark:text-gray-300">
              Configure sua empresa e comece a usar o sistema
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField
                id="companyName"
                label="Nome da Empresa"
                placeholder="Sua Empresa Lda."
                value={formData.companyName}
                onChange={(value) => handleInputChange('companyName', value)}
                Icon={Building2}
                disabled={isLoading}
              >
                {errors.companyName && <p className="text-xs text-red-600">{errors.companyName}</p>}
              </FormField>

              <FormField
                id="nif"
                label="NIF da Empresa"
                placeholder="123456789"
                value={formData.nif}
                onChange={(value) => handleInputChange('nif', value)}
                Icon={FileText}
                disabled={isLoading}
              >
                {errors.nif && <p className="text-xs text-red-600">{errors.nif}</p>}
              </FormField>

              <FormField
                id="adminName"
                label="Nome do Administrador"
                placeholder="João Silva"
                value={formData.adminName}
                onChange={(value) => handleInputChange('adminName', value)}
                Icon={User}
                disabled={isLoading}
              >
                {errors.adminName && <p className="text-xs text-red-600">{errors.adminName}</p>}
              </FormField>

              <FormField
                id="email"
                label="Email"
                type="email"
                placeholder="admin@suaempresa.com"
                value={formData.email}
                onChange={(value) => handleInputChange('email', value)}
                Icon={Mail}
                disabled={isLoading}
              >
                {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
              </FormField>

              <FormField
                id="password"
                label="Senha"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={(value) => handleInputChange('password', value)}
                Icon={Lock}
                disabled={isLoading}
                showToggle
                onToggle={() => setShowPassword(!showPassword)}
                ToggleIcon={showPassword ? EyeOff : Eye}
              >
                {errors.password && <p className="text-xs text-red-600">{errors.password}</p>}
                <PasswordStrengthIndicator 
                  password={formData.password} 
                  strength={passwordStrength} 
                />
              </FormField>

              <PasswordConfirmationField
                value={formData.confirmPassword}
                onChange={(value) => handleInputChange('confirmPassword', value)}
                password={formData.password}
                showPassword={showConfirmPassword}
                onToggleShow={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={isLoading}
              />

              {errors.confirmPassword && <p className="text-xs text-red-600">{errors.confirmPassword}</p>}

              {/* Terms and Conditions */}
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="terms"
                  checked={acceptTerms}
                  onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                  disabled={isLoading}
                  className="mt-0.5"
                />
                <Label htmlFor="terms" className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                  Aceito os{' '}
                  <Button type="button" variant="link" className="p-0 h-auto text-xs text-blue-600 hover:text-blue-800">
                    termos de uso
                  </Button>
                  {' '}e{' '}
                  <Button type="button" variant="link" className="p-0 h-auto text-xs text-blue-600 hover:text-blue-800">
                    política de privacidade
                  </Button>
                </Label>
              </div>

              {/* Register Button */}
              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-medium"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Criando conta...
                  </>
                ) : (
                  'Criar Conta'
                )}
              </Button>
            </form>

            {/* Login Link */}
            <div className="text-center pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Já tem uma conta?{' '}
                <Button
                  type="button"
                  variant="link"
                  onClick={onSwitchToLogin}
                  className="p-0 h-auto text-sm text-blue-600 hover:text-blue-800 font-medium"
                  disabled={isLoading}
                >
                  Fazer login
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegisterForm;
