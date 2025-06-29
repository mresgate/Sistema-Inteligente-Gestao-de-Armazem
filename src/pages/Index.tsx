import { useState } from "react";
import ProductManagement from "@/components/ProductManagement";
import InventoryManager from "@/components/InventoryManager";
import SupplierManagement from "@/components/SupplierManagement";
import LocationManager from "@/components/LocationManager";
import BarcodeScanner from "@/components/BarcodeScanner";
import FiscalReports from "@/components/FiscalReports";
import NotificationPanel from "@/components/notifications/NotificationPanel";
import EnhancedDashboard from "@/components/dashboard/EnhancedDashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardStats from "@/components/dashboard/DashboardStats";
import RecentMovements from "@/components/dashboard/RecentMovements";
import { Filter } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

// Tipagem para o array de movimentos recentes, combinado com o componente
import type { RecentMovement } from "@/components/dashboard/RecentMovements";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { t } = useLanguage();

  // Mock data para demonstração
  const stats = {
    totalProducts: 1247,
    lowStock: 23,
    totalSuppliers: 15,
    todayMovements: 45
  };

  // Garantir que o tipo é RecentMovement[] para ficar compatível com o componente
  const recentMovements: RecentMovement[] = [
    { id: 1, product: t('product_screws_m6_20mm'), type: "entrada", quantity: 500, date: "2024-06-14", supplier: t('supplier_ferragens_silva') },
    { id: 2, product: t('product_phillips_screwdriver_2'), type: "saida", quantity: 12, date: "2024-06-14", location: "Setor A-2" },
    { id: 3, product: t('product_bosch_drill'), type: "entrada", quantity: 5, date: "2024-06-13", supplier: t('supplier_toolmax') },
    { id: 4, product: t('product_wire_cable'), type: "saida", quantity: 100, date: "2024-06-13", location: "Setor B-1" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <DashboardHeader />
      <div className="container mx-auto p-6">
        {/* Welcome Message */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent mb-2">
            {t('welcome')}
          </h2>
          <p className="text-slate-600 dark:text-slate-300">{t('inventory_control')}</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-8 bg-white/80 backdrop-blur-sm border border-slate-200 dark:bg-gray-800/80 dark:border-gray-700">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              {t('dashboard')}
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              {t('products')}
            </TabsTrigger>
            <TabsTrigger value="inventory" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              {t('inventory')}
            </TabsTrigger>
            <TabsTrigger value="suppliers" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              {t('suppliers')}
            </TabsTrigger>
            <TabsTrigger value="locations" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              {t('locations')}
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              {t('notifications')}
            </TabsTrigger>
            <TabsTrigger value="scanner" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              {t('scanner')}
            </TabsTrigger>
            <TabsTrigger value="fiscal" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-green-500 data-[state=active]:text-white">
              {t('fiscal_reports')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Botão de filtro para acessar dashboard avançado */}
            <div className="flex justify-end mb-4">
              <Button 
                onClick={() => setActiveTab("enhanced-dashboard")}
                className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white"
              >
                <Filter className="h-4 w-4 mr-2" />
                {t('advanced_filters')}
              </Button>
            </div>
            <DashboardStats stats={stats} />
            <RecentMovements recentMovements={recentMovements} />
          </TabsContent>

          <TabsContent value="enhanced-dashboard">
            <EnhancedDashboard />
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

          <TabsContent value="notifications">
            <NotificationPanel />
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
