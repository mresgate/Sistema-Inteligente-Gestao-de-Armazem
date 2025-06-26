import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, ArrowDown, Truck, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface DashboardStatsProps {
  stats: {
    totalProducts: number,
    lowStock: number,
    totalSuppliers: number,
    todayMovements: number
  }
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ stats }) => {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium opacity-90">{t('total_products')}</CardTitle>
          <Package className="h-4 w-4 opacity-90" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalProducts.toLocaleString()}</div>
          <p className="text-xs opacity-80">{t('since_last_month')}</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium opacity-90">{t('low_stock')}</CardTitle>
          <ArrowDown className="h-4 w-4 opacity-90" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.lowStock}</div>
          <p className="text-xs opacity-80">{t('requires_attention')}</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium opacity-90">{t('suppliers')}</CardTitle>
          <Truck className="h-4 w-4 opacity-90" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalSuppliers}</div>
          <p className="text-xs opacity-80">{t('active_partners')}</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium opacity-90">{t('today_movements')}</CardTitle>
          <Calendar className="h-4 w-4 opacity-90" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.todayMovements}</div>
          <p className="text-xs opacity-80">{t('entries_exits')}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardStats;
