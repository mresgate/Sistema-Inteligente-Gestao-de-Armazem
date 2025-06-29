import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Package, Calendar, Box } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface SupplierSummaryCardsProps {
  summaryStats: {
    total: number;
    active: number;
    totalOrders: number;
    categories: number;
  };
}

const SupplierSummaryCards = ({ summaryStats }: SupplierSummaryCardsProps) => {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card className="bg-blue-900/60 dark:bg-blue-900/70 text-white border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('total_suppliers')}</CardTitle>
          <Truck className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryStats.total}</div>
        </CardContent>
      </Card>
      <Card className="bg-emerald-700/70 dark:bg-emerald-800/60 text-white border-0 shadow-2xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('active')}</CardTitle>
          <Package className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryStats.active}</div>
        </CardContent>
      </Card>
      <Card className="bg-gradient-to-br from-purple-700/80 to-pink-700/80 text-white border-0 shadow-2xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('total_orders')}</CardTitle>
          <Calendar className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryStats.totalOrders}</div>
        </CardContent>
      </Card>
      <Card className="bg-gradient-to-br from-orange-600/80 to-red-700/80 text-white border-0 shadow-2xl">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{t('categories')}</CardTitle>
          <Box className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryStats.categories}</div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SupplierSummaryCards;
