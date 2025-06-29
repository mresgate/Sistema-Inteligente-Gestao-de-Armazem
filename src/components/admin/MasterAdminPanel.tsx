import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import AdminStatisticsCards from "./AdminStatisticsCards";
import AdminHeader from "./AdminHeader";
import CompanyFormDialog from "./CompanyFormDialog";

const MasterAdminPanel: React.FC = () => {
  const { companies, updateCompany, createCompany, deleteCompany, logout } = useAuth();
  const { toast } = useToast();
  const [showNewCompanyForm, setShowNewCompanyForm] = useState(false);

  const handleCreateCompany = async (companyData: any) => {
    try {
      await createCompany(companyData);
      toast({
        title: "Empresa criada!",
        description: `${companyData.name} foi criada com sucesso.`,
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
        <AdminHeader onLogout={logout} />

        {/* Statistics Cards */}
        <AdminStatisticsCards stats={stats} />

        {/* Main Content */}
        <Tabs defaultValue="companies" className="space-y-4">
          <TabsList>
            <TabsTrigger value="companies">Gestão de Empresas</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="companies" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Empresas do Sistema</h2>
              <Button onClick={() => setShowNewCompanyForm(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Nova Empresa
              </Button>
            </div>

            <div className="grid gap-4">
              {companies.map((company) => (
                <Card key={company.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{company.name}</h3>
                        <p className="text-sm text-gray-600">{company.slug}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant={company.plan === 'enterprise' ? 'default' : company.plan === 'premium' ? 'secondary' : 'outline'}>
                            {company.plan}
                          </Badge>
                          <Badge variant={company.isActive ? 'default' : 'destructive'}>
                            {company.isActive ? 'Ativa' : 'Inativa'}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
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

          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Configurações do Sistema</CardTitle>
                <CardDescription>
                  Configurações globais do sistema
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Configurações do sistema serão implementadas aqui.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Company Form Dialog */}
        <CompanyFormDialog
          isOpen={showNewCompanyForm}
          onClose={() => setShowNewCompanyForm(false)}
          onSubmit={handleCreateCompany}
        />
      </div>
    </div>
  );
};

export default MasterAdminPanel;
