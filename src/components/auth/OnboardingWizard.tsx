
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Building2, 
  Users, 
  Settings, 
  Link2, 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  Loader2,
  Mail,
  Zap,
  Calculator,
  Globe
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface OnboardingWizardProps {
  onComplete: () => void;
}

const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const { company, updateOnboarding } = useAuth();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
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
    selectedModules: [] as string[],
    
    // Step 4 - Integrations
    selectedIntegrations: [] as string[],
  });

  const steps = [
    {
      id: 1,
      title: "Informações da Empresa",
      description: "Complete os dados da sua empresa",
      icon: Building2,
    },
    {
      id: 2,
      title: "Permissões de Usuários",
      description: "Configure usuários e permissões",
      icon: Users,
    },
    {
      id: 3,
      title: "Módulos do Sistema",
      description: "Ative as funcionalidades necessárias",
      icon: Settings,
    },
    {
      id: 4,
      title: "Integrações",
      description: "Conecte com outros serviços",
      icon: Link2,
    },
  ];

  const modules = [
    { id: 'inventory', name: 'Gestão de Inventário', description: 'Controle completo de estoque' },
    { id: 'suppliers', name: 'Gestão de Fornecedores', description: 'Cadastro e acompanhamento' },
    { id: 'products', name: 'Gestão de Produtos', description: 'Catálogo e especificações' },
    { id: 'locations', name: 'Gestão de Localizações', description: 'Organização do armazém' },
    { id: 'reports', name: 'Relatórios Avançados', description: 'Analytics e insights' },
    { id: 'barcode', name: 'Scanner de Código de Barras', description: 'Leitura automática' },
  ];

  const integrations = [
    { id: 'email', name: 'Email Marketing', icon: Mail, description: 'Mailchimp, SendGrid' },
    { id: 'automation', name: 'Automação', icon: Zap, description: 'Zapier, Make' },
    { id: 'accounting', name: 'Contabilidade', icon: Calculator, description: 'QuickBooks, Sage' },
    { id: 'ecommerce', name: 'E-commerce', icon: Globe, description: 'Shopify, WooCommerce' },
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addUserEmail = () => {
    setFormData(prev => ({
      ...prev,
      userEmails: [...prev.userEmails, ''],
      roles: [...prev.roles, 'user'],
    }));
  };

  const removeUserEmail = (index: number) => {
    setFormData(prev => ({
      ...prev,
      userEmails: prev.userEmails.filter((_, i) => i !== index),
      roles: prev.roles.filter((_, i) => i !== index),
    }));
  };

  const updateUserEmail = (index: number, email: string) => {
    const newEmails = [...formData.userEmails];
    newEmails[index] = email;
    setFormData(prev => ({ ...prev, userEmails: newEmails }));
  };

  const updateUserRole = (index: number, role: string) => {
    const newRoles = [...formData.roles];
    newRoles[index] = role;
    setFormData(prev => ({ ...prev, roles: newRoles }));
  };

  const toggleModule = (moduleId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedModules: prev.selectedModules.includes(moduleId)
        ? prev.selectedModules.filter(id => id !== moduleId)
        : [...prev.selectedModules, moduleId],
    }));
  };

  const toggleIntegration = (integrationId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedIntegrations: prev.selectedIntegrations.includes(integrationId)
        ? prev.selectedIntegrations.filter(id => id !== integrationId)
        : [...prev.selectedIntegrations, integrationId],
    }));
  };

  const handleNext = async () => {
    setIsLoading(true);
    
    try {
      await updateOnboarding(currentStep, formData);
      
      if (currentStep < steps.length) {
        setCurrentStep(prev => prev + 1);
      } else {
        toast({
          title: "Configuração concluída!",
          description: "Sua empresa está pronta para usar o sistema.",
        });
        onComplete();
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao salvar as configurações.",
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

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Endereço da Empresa</Label>
              <Input
                id="address"
                placeholder="Rua, número, cidade"
                value={formData.companyAddress}
                onChange={(e) => handleInputChange('companyAddress', e.target.value)}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  placeholder="+351 123 456 789"
                  value={formData.companyPhone}
                  onChange={(e) => handleInputChange('companyPhone', e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  placeholder="www.suaempresa.com"
                  value={formData.companyWebsite}
                  onChange={(e) => handleInputChange('companyWebsite', e.target.value)}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="size">Tamanho da Empresa</Label>
              <Select value={formData.companySize} onValueChange={(value) => handleInputChange('companySize', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tamanho" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-10">1-10 funcionários</SelectItem>
                  <SelectItem value="11-50">11-50 funcionários</SelectItem>
                  <SelectItem value="51-200">51-200 funcionários</SelectItem>
                  <SelectItem value="201+">201+ funcionários</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="inviteUsers"
                checked={formData.inviteUsers}
                onCheckedChange={(checked) => handleInputChange('inviteUsers', checked)}
              />
              <Label htmlFor="inviteUsers">Convidar outros usuários agora</Label>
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
                          <SelectItem value="admin">Administrador</SelectItem>
                          <SelectItem value="manager">Gestor</SelectItem>
                          <SelectItem value="user">Usuário</SelectItem>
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
                  + Adicionar usuário
                </Button>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Selecione os módulos que deseja ativar em sua empresa:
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

      case 4:
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Conecte com serviços externos para expandir funcionalidades:
            </p>
            
            <div className="grid gap-3">
              {integrations.map((integration) => {
                const Icon = integration.icon;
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

      default:
        return null;
    }
  };

  const currentStepData = steps[currentStep - 1];
  const StepIcon = currentStepData.icon;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* Progress Steps */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  step.id < currentStep
                    ? 'bg-green-500 border-green-500 text-white'
                    : step.id === currentStep
                    ? 'bg-blue-500 border-blue-500 text-white'
                    : 'bg-gray-100 border-gray-300 text-gray-400'
                }`}
              >
                {step.id < currentStep ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-medium">{step.id}</span>
                )}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-16 h-0.5 mx-2 transition-all ${
                    step.id < currentStep ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <Card className="border-0 shadow-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader className="space-y-4 pb-6">
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <StepIcon className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="text-center">
              <Badge variant="outline" className="mb-2">
                Etapa {currentStep} de {steps.length}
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
            {renderStepContent()}

            <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-2">
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={isLoading}
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Anterior
                  </Button>
                )}
                
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleSkip}
                  disabled={isLoading}
                  className="text-gray-500"
                >
                  Pular etapa
                </Button>
              </div>

              <Button
                onClick={handleNext}
                disabled={isLoading}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Salvando...
                  </>
                ) : currentStep === steps.length ? (
                  'Finalizar Configuração'
                ) : (
                  <>
                    Próximo
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Company Info */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            Configurando: <span className="font-medium">{company?.name}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OnboardingWizard;
