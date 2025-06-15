import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUp, ArrowDown, Package, Truck, Box, Calendar, LogOut, Settings, User, Moon, Sun } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import ProductManagement from "@/components/ProductManagement";
import InventoryManager from "@/components/InventoryManager";
import SupplierManagement from "@/components/SupplierManagement";
import LocationManager from "@/components/LocationManager";
import BarcodeScanner from "@/components/BarcodeScanner";
import FiscalReports from "@/components/FiscalReports";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { user, company, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Mock data para demonstração
  const stats = {
    totalProducts: 1247,
    lowStock: 23,
    totalSuppliers: 15,
    todayMovements: 45
  };

  const recentMovements = [
    { id: 1, product: "Parafusos M6", type: "entrada", quantity: 500, date: "2024-06-14", supplier: "Ferragens Silva" },
    { id: 2, product: "Chave Phillips", type: "saida", quantity: 12, date: "2024-06-14", location: "Setor A-2" },
    { id: 3, product: "Furadeira Bosch", type: "entrada", quantity: 5, date: "2024-06-13", supplier: "ToolMax" },
    { id: 4, product: "Cabos Elétricos", type: "saida", quantity: 100, date: "2024-06-13", location: "Setor B-1" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Box className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  {company?.name}
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Sistema de Gestão de Armazém
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full"
              >
                {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>
              
              <div className="flex items-center space-x-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <User className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {user?.name}
                </span>
                <Badge variant="outline" className="text-xs">
                  {user?.role}
                </Badge>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/settings')}
              >
                <Settings className="h-5 w-5" />
              </Button>
              
              <Button 
                variant="ghost" 
                size="icon"
                onClick={logout}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6">
        {/* Welcome Message */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent mb-2">
            Bem-vindo, {user?.name}
          </h2>
          <p className="text-slate-600 dark:text-slate-300">Controle completo do seu inventário e operações</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7 bg-white/80 backdrop-blur-sm border border-slate-200 dark:bg-gray-800/80 dark:border-gray-700">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              Produtos
            </TabsTrigger>
            <TabsTrigger value="inventory" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              Inventário
            </TabsTrigger>
            <TabsTrigger value="suppliers" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              Fornecedores
            </TabsTrigger>
            <TabsTrigger value="locations" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              Localizações
            </TabsTrigger>
            <TabsTrigger value="scanner" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              Scanner
            </TabsTrigger>
            <TabsTrigger value="fiscal" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              Relatórios Fiscais
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium opacity-90">Total de Produtos</CardTitle>
                  <Package className="h-4 w-4 opacity-90" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalProducts.toLocaleString()}</div>
                  <p className="text-xs opacity-80">+12% desde o mês passado</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium opacity-90">Estoque Baixo</CardTitle>
                  <ArrowDown className="h-4 w-4 opacity-90" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.lowStock}</div>
                  <p className="text-xs opacity-80">Requer atenção</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium opacity-90">Fornecedores</CardTitle>
                  <Truck className="h-4 w-4 opacity-90" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalSuppliers}</div>
                  <p className="text-xs opacity-80">Parceiros ativos</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium opacity-90">Movimentos Hoje</CardTitle>
                  <Calendar className="h-4 w-4 opacity-90" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.todayMovements}</div>
                  <p className="text-xs opacity-80">Entradas e saídas</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Movements */}
            <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg dark:bg-gray-800/80 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-slate-800 dark:text-slate-200">Movimentações Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentMovements.map((movement) => (
                    <div key={movement.id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-700 rounded-lg border border-slate-100 dark:border-gray-600 hover:shadow-md transition-all duration-200">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-full ${movement.type === 'entrada' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-blue-100 dark:bg-blue-900/20'}`}>
                          {movement.type === 'entrada' ? 
                            <ArrowUp className="h-4 w-4 text-green-600 dark:text-green-400" /> : 
                            <ArrowDown className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          }
                        </div>
                        <div>
                          <p className="font-medium text-slate-800 dark:text-slate-200">{movement.product}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {movement.supplier ? `Fornecedor: ${movement.supplier}` : `Local: ${movement.location}`}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={movement.type === 'entrada' ? 'default' : 'secondary'} className="mb-1">
                          {movement.type === 'entrada' ? '+' : '-'}{movement.quantity}
                        </Badge>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{movement.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <ProductManagement />
          </TabsContent>

          <TabsContent value="inventory">
            <InventoryManager />
          </TabsContent>

          <TabsContent value="suppliers">
            <SupplierManagement />
          </TabsContent>

          <TabsContent value="locations">
            <LocationManager />
          </TabsContent>

          <TabsContent value="scanner">
            <BarcodeScanner />
          </TabsContent>

          <TabsContent value="fiscal">
            <FiscalReports />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
