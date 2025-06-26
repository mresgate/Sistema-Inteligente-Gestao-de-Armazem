import { ArrowUp, ArrowDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

// Export the RecentMovement type so it can be imported elsewhere
export interface RecentMovement {
  id: number;
  product: string;
  type: "entrada" | "saida";
  quantity: number;
  date: string;
  supplier?: string;
  location?: string;
}

interface RecentMovementsProps {
  recentMovements: RecentMovement[];
}

const RecentMovements: React.FC<RecentMovementsProps> = ({ recentMovements }) => {
  const { t } = useLanguage();
  return (
    <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg dark:bg-gray-800/80 dark:border-gray-700">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-slate-800 dark:text-slate-200">
          {t('recent_movements')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentMovements.map((movement) => (
            <div
              key={movement.id}
              className="flex items-center justify-between p-4 bg-white dark:bg-gray-700 rounded-lg border border-slate-100 dark:border-gray-600 hover:shadow-md transition-all duration-200"
            >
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
                    {movement.supplier ? `${t('supplier')}: ${movement.supplier}` : `${t('location')}: ${movement.location}`}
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
  );
};

export default RecentMovements;
