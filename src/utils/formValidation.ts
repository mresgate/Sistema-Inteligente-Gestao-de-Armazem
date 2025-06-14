
export const calculatePasswordStrength = (password: string): number => {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  return strength;
};

export interface FormData {
  companyName: string;
  nif: string;
  adminName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ValidationError {
  title: string;
  description: string;
}

export const validateRegistrationForm = (
  formData: FormData,
  passwordStrength: number,
  acceptTerms: boolean
): ValidationError | null => {
  if (!formData.companyName.trim()) {
    return {
      title: "Campo obrigatório",
      description: "Nome da empresa é obrigatório.",
    };
  }

  if (!formData.nif.trim()) {
    return {
      title: "Campo obrigatório",
      description: "NIF da empresa é obrigatório.",
    };
  }

  if (!formData.adminName.trim()) {
    return {
      title: "Campo obrigatório",
      description: "Nome do administrador é obrigatório.",
    };
  }

  if (!formData.email.trim()) {
    return {
      title: "Campo obrigatório",
      description: "Email é obrigatório.",
    };
  }

  if (!formData.password) {
    return {
      title: "Campo obrigatório",
      description: "Senha é obrigatória.",
    };
  }

  if (formData.password !== formData.confirmPassword) {
    return {
      title: "Senhas não coincidem",
      description: "A confirmação de senha deve ser igual à senha.",
    };
  }

  if (passwordStrength < 3) {
    return {
      title: "Senha muito fraca",
      description: "A senha deve ter pelo menos 8 caracteres, incluindo maiúsculas, minúsculas e números.",
    };
  }

  if (!acceptTerms) {
    return {
      title: "Termos de uso",
      description: "Você deve aceitar os termos de uso para continuar.",
    };
  }

  return null;
};
