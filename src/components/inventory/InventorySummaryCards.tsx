
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Box, Package, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export interface InventorySummaryStats {
  total: number;
  completed: number;
  discrepancies: number;
  pending: number;
}

const InventorySummaryCards = ({ summaryStats }: { summaryStats: InventorySummaryStats }) => {
  const { t } = useLanguage();
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card className="bg-blue-900/60 dark:bg-blue-900/70 text-white border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader className="space-y-0 pb-1">
          <CardTitle className="text-sm font-medium">{t('total_items')}</CardTitle>
          <Box className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryStats.total}</div>
        </CardContent>
      </Card>
      <Card className="bg-emerald-700/70 dark:bg-emerald-800/60 text-white border-0 shadow-2xl">
        <CardHeader className="space-y-0 pb-1">
          <CardTitle className="text-sm font-medium">{t('completed')}</CardTitle>
          <Package className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryStats.completed}</div>
        </CardContent>
      </Card>
      <Card className="bg-gradient-to-br from-orange-600/80 to-red-700/90 text-white border-0 shadow-2xl">
        <CardHeader className="space-y-0 pb-1">
          <CardTitle className="text-sm font-medium">{t('discrepancies')}</CardTitle>
          <Calendar className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryStats.discrepancies}</div>
        </CardContent>
      </Card>
      <Card className="bg-gradient-to-br from-purple-700/80 to-blue-900/80 text-white border-0 shadow-2xl">
        <CardHeader className="space-y-0 pb-1">
          <CardTitle className="text-sm font-medium">{t('pending')}</CardTitle>
          <Calendar className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryStats.pending}</div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InventorySummaryCards;
