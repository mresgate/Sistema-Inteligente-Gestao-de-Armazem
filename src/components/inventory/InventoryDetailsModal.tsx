
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Package, MapPin, Calendar, TrendingUp, AlertTriangle } from "lucide-react";

interface InventoryItem {
  id: string;
  productName: string;
  category: string;
  location: string;
  currentStock: number;
  countedStock: number;
  difference: number;
  lastCounted: string;
  status: "pending" | "completed" | "discrepancy";
}

interface InventoryDetailsModalProps {
  item: InventoryItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const InventoryDetailsModal = ({ item, open, onOpenChange }: InventoryDetailsModalProps) => {
  if (!item) return null;

  const getStatusInfo = () => {
    switch (item.status) {
      case "completed":
        return { label: "Completo", color: "bg-green-600", icon: Package };
      case "discrepancy":
        return { label: "Divergência", color: "bg-red-600", icon: AlertTriangle };
      case "pending":
        return { label: "Pendente", color: "bg-yellow-600", icon: Package };
      default:
        return { label: "Desconhecido", color: "bg-gray-600", icon: Package };
    }
  };

  const statusInfo = getStatusInfo();
  const StatusIcon = statusInfo.icon;

  const getDiscrepancyAnalysis = () => {
    const percentageDiff = item.currentStock > 0 ? (item.difference / item.currentStock) * 100 : 0;
    let severity = "baixa";
    let recommendation = "Divergência dentro do padrão aceitável.";

    if (Math.abs(percentageDiff) > 10) {
      severity = "alta";
      recommendation = "Recomenda-se investigação detalhada da causa da divergência.";
    } else if (Math.abs(percentageDiff) > 5) {
      severity = "média";
      recommendation = "Verificar procedimentos de controle de estoque.";
    }

    return { percentageDiff, severity, recommendation };
  };

  const discrepancyAnalysis = getDiscrepancyAnalysis();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-white/95 dark:bg-gray-900/95 border-0 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            Detalhes do Inventário
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informações Básicas */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <StatusIcon className="h-6 w-6 text-blue-500" />
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                  {item.productName}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Categoria: {item.category}
                </p>
              </div>
              <Badge className={`${statusInfo.color} text-white ml-auto`}>
                {statusInfo.label}
              </Badge>
            </div>

            <Separator />

            {/* Status da Contagem */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Estoque Sistema</p>
                <p className="text-2xl font-bold text-blue-600">{item.currentStock}</p>
              </div>

              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Contagem Física</p>
                <p className="text-2xl font-bold text-green-600">{item.countedStock}</p>
              </div>

              <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Diferença</p>
                <p className={`text-2xl font-bold ${
                  item.difference > 0 ? 'text-green-600' : 
                  item.difference < 0 ? 'text-red-600' : 
                  'text-slate-600'
                }`}>
                  {item.difference > 0 ? '+' : ''}{item.difference}
                </p>
              </div>
            </div>

            {/* Informações Adicionais */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-slate-600" />
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Localização</p>
                  <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">{item.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-slate-600" />
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Última Contagem</p>
                  <p className="text-lg font-semibold text-slate-600 dark:text-slate-400">
                    {new Date(item.lastCounted).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>
            </div>

            {/* Análise de Divergência */}
            {item.difference !== 0 && (
              <>
                <Separator />
                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="h-5 w-5 text-orange-600" />
                    <h4 className="font-semibold text-orange-800 dark:text-orange-200">Análise de Divergência</h4>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-orange-700 dark:text-orange-300">Percentual de Divergência</p>
                        <p className="text-lg font-bold text-orange-600">
                          {discrepancyAnalysis.percentageDiff.toFixed(1)}%
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-orange-700 dark:text-orange-300">Severidade</p>
                        <Badge variant={discrepancyAnalysis.severity === "alta" ? "destructive" : 
                          discrepancyAnalysis.severity === "média" ? "default" : "secondary"}>
                          {discrepancyAnalysis.severity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-orange-700 dark:text-orange-300 mb-1">Recomendação</p>
                      <p className="text-sm text-orange-600 dark:text-orange-400">
                        {discrepancyAnalysis.recommendation}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Histórico Simulado */}
            <Separator />
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">Histórico de Contagens</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR')}
                  </span>
                  <span className="text-sm font-medium">Sistema: {item.currentStock + 10} | Físico: {item.countedStock + 8}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR')}
                  </span>
                  <span className="text-sm font-medium">Sistema: {item.currentStock + 25} | Físico: {item.countedStock + 25}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InventoryDetailsModal;
