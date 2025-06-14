
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { 
  Building2, 
  Users, 
  TrendingUp, 
  Settings, 
  Plus, 
  Edit, 
  Trash2,
  Eye,
  EyeOff,
  Crown
} from "lucide-react";

const MasterAdminPanel: React.FC = () => {
  const { companies, updateCompany, createCompany, deleteCompany, logout } = useAuth();
  const { toast } = useToast();
  const [showNewCompanyForm, setShowNewCompanyForm] = useState(false);
  const [newCompany, setNewCompany] = useState({
    name: '',
    slug: '',
    plan: 'basic' as 'basic' | 'premium' | 'enterprise',
    isActive: true,
    adminCount: 1,
    userCount: 1,
  });

  const handleCreateCompany = async () => {
    if (!newCompany.name || !newCompany.slug) {
      toast({
        title: "Campos obrigatórios",
        description: "Nome e slug são obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    try {
      await createCompany(newCompany);
      toast({
        title: "Empresa criada!",
        description: `${newCompany.name} foi criada com sucesso.`,
      });
      setNewCompany({
        name: '',
        slug: '',
        plan: 'basic',
        isActive: true,
        adminCount: 1,
        userCount: 1,
      });
      setShowNewCompanyForm(false);
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível criar a empresa.",
        variant: "destructive",
      });
    }
  };

  const handleToggleCompanyStatus = async (companyId: string, currentStatus: boolean) => {
    try {
      await updateCompany(companyId, { isActive: !currentStatus });
      toast({
        title: "Status atualizado!",
        description: `Empresa ${!currentStatus ? 'ativada' : 'desativada'} com sucesso.`,
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível atualizar o status.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteCompany = async (companyId: string, companyName: string) => {
    if (window.confirm(`Tem certeza que deseja excluir ${companyName}?`)) {
      try {
        await deleteCompany(companyId);
        toast({
          title: "Empresa excluída!",
          description: `${companyName} foi excluída com sucesso.`,
        });
      } catch (error) {
        toast({
          title: "Erro",
          description: "Não foi possível excluir a empresa.",
          variant: "destructive",
        });
      }
    }
  };

  const getStatistics = () => {
    const totalCompanies = companies.length;
    const activeCompanies = companies.filter(c => c.isActive).length;
    const totalUsers = companies.reduce((sum, c) => sum + (c.userCount || 0), 0);
    const totalAdmins = companies.reduce((sum, c) => sum + (c.adminCount || 0), 0);

    return { totalCompanies, activeCompanies, totalUsers, totalAdmins };
  };

  const stats = getStatistics();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <Crown className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Painel Master Admin
              </h1>
              <p className="text-gray-600 dark:text-gray-300">Gestão global do sistema</p>
            </div>
          </div>
          <Button onClick={logout} variant="outline">
            Sair
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Building2 className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold">{stats.totalCompanies}</p>
                  <p className="text-sm text-gray-600">Total de Empresas</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div>
                  <p className="text-2xl font-bold">{stats.activeCompanies}</p>
                  <p className="text-sm text-gray-600">Empresas Ativas</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Users className="h-8 w-8 text-purple-600" />
                <div>
                  <p className="text-2xl font-bold">{stats.totalUsers}</p>
                  <p className="text-sm text-gray-600">Total de Usuários</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Settings className="h-8 w-8 text-orange-600" />
                <div>
                  <p className="text-2xl font-bold">{stats.totalAdmins}</p>
                  <p className="text-sm text-gray-600">Total de Admins</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="companies" className="space-y-4">
          <TabsList>
            <TabsTrigger value="companies">Gestão de Empresas</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="companies" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Empresas do Sistema</h2>
              <Button onClick={() => setShowNewCompanyForm(!showNewCompanyForm)}>
                <Plus className="h-4 w-4 mr-2" />
                Nova Empresa
              </Button>
            </div>

            {/* New Company Form */}
            {showNewCompanyForm && (
              <Card>
                <CardHeader>
                  <CardTitle>Criar Nova Empresa</CardTitle>
                  <CardDescription>Adicione uma nova empresa ao sistema</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="companyName">Nome da Empresa</Label>
                      <Input
                        id="companyName"
                        value={newCompany.name}
                        onChange={(e) => setNewCompany(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Nome da empresa"
                      />
                    </div>
                    <div>
                      <Label htmlFor="companySlug">Slug</Label>
                      <Input
                        id="companySlug"
                        value={newCompany.slug}
                        onChange={(e) => setNewCompany(prev => ({ ...prev, slug: e.target.value }))}
                        placeholder="slug-da-empresa"
                      />
                    </div>
                    <div>
                      <Label htmlFor="plan">Plano</Label>
                      <Select value={newCompany.plan} onValueChange={(value: 'basic' | 'premium' | 'enterprise') => setNewCompany(prev => ({ ...prev, plan: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="basic">Básico</SelectItem>
                          <SelectItem value="premium">Premium</SelectItem>
                          <SelectItem value="enterprise">Enterprise</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={handleCreateCompany}>Criar Empresa</Button>
                    <Button variant="outline" onClick={() => setShowNewCompanyForm(false)}>Cancelar</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Companies List */}
            <div className="grid gap-4">
              {companies.map((company) => (
                <Card key={company.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                          <Building2 className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{company.name}</h3>
                          <p className="text-sm text-gray-600">
                            {company.slug} • {company.userCount || 0} usuários • {company.adminCount || 0} admins
                          </p>
                          <p className="text-xs text-gray-500">Criada em {company.createdAt}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge variant={company.plan === 'enterprise' ? 'default' : company.plan === 'premium' ? 'secondary' : 'outline'}>
                          {company.plan}
                        </Badge>
                        <Badge variant={company.isActive ? 'default' : 'destructive'}>
                          {company.isActive ? 'Ativa' : 'Inativa'}
                        </Badge>
                        
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleToggleCompanyStatus(company.id, company.isActive)}
                        >
                          {company.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        
                        <Button
                          size="sm"
                          variant="outline"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteCompany(company.id, company.name)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Configurações do Sistema</CardTitle>
                <CardDescription>Configurações globais do sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Configurações do sistema em desenvolvimento...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MasterAdminPanel;
