import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Brain, ShoppingCart, TrendingUp, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  supplier: string;
  price: number;
}

interface RestockSuggestion {
  product: Product;
  suggestedQuantity: number;
  priority: "high" | "medium" | "low";
  reason: string;
  trend: "increasing" | "stable" | "decreasing";
  lastMovements: number[];
  averageConsumption: number;
  daysUntilStockout: number;
}

interface RestockSuggestionsProps {
  products: Product[];
}

const RestockSuggestions = ({ products }: RestockSuggestionsProps) => {
  const { toast } = useToast();
  const [suggestions, setSuggestions] = useState<RestockSuggestion[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { t } = useLanguage();

  // Simular análise de IA para sugestões de reabastecimento
  const analyzeRestockNeeds = () => {
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const newSuggestions: RestockSuggestion[] = products
        .filter(product => product.stock <= product.minStock * 1.5) // Produtos próximos do estoque mínimo
        .map(product => {
          // Simular dados históricos e tendências
          const lastMovements = Array.from({ length: 7 }, () => Math.floor(Math.random() * 20) + 5);
          const averageConsumption = lastMovements.reduce((sum, val) => sum + val, 0) / lastMovements.length;
          const daysUntilStockout = Math.floor(product.stock / averageConsumption);
          
          let priority: "high" | "medium" | "low" = "low";
          let reason = "";
          
          if (product.stock <= product.minStock) {
            priority = "high";
            reason = t('critical_stock_below_minimum');
          } else if (daysUntilStockout <= 7) {
            priority = "high";
            reason = t('forecast_rupture_less_7_days');
          } else if (daysUntilStockout <= 14) {
            priority = "medium";
            reason = t('forecast_rupture_less_14_days');
          } else {
            priority = "low";
            reason = t('preventive_restock_based_history');
          }

          const trendRandom = Math.random();
          const trend: "increasing" | "stable" | "decreasing" = 
            trendRandom > 0.6 ? "increasing" : 
            trendRandom > 0.3 ? "stable" : "decreasing";
          
          const suggestedQuantity = Math.max(
            product.minStock * 2 - product.stock,
            Math.ceil(averageConsumption * 30) // 30 dias de consumo
          );

          return {
            product,
            suggestedQuantity,
            priority,
            reason,
            trend,
            lastMovements,
            averageConsumption,
            daysUntilStockout
          };
        })
        .sort((a, b) => {
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        });

      setSuggestions(newSuggestions);
      setIsAnalyzing(false);
      
      toast({
        title: t('analysis_completed'),
        description: `${newSuggestions.length} ${t('restock_suggestions_identified')}`
      });
    }, 2000);
  };

  useEffect(() => {
    if (products.length > 0) {
      analyzeRestockNeeds();
    }
  }, [products]);

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">{t('high')}</Badge>;
      case "medium":
        return <Badge className="bg-yellow-500 text-white">{t('medium')}</Badge>;
      case "low":
        return <Badge variant="secondary">{t('low')}</Badge>;
      default:
        return <Badge variant="outline">-</Badge>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "increasing":
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case "decreasing":
        return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />;
      default:
        return <div className="h-4 w-4 bg-gray-400 rounded-full" />;
    }
  };

  const generatePurchaseOrder = (suggestion: RestockSuggestion) => {
    toast({
      title: t('purchase_order_generated'),
      description: t('order_for_units_sent_to_supplier')
        .replace('{quantity}', suggestion.suggestedQuantity.toString())
        .replace('{product}', suggestion.product.name)
        .replace('{supplier}', suggestion.product.supplier)
    });
  };

  return (
    <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-500" />
            <CardTitle className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              {t('intelligent_restock_suggestions')}
            </CardTitle>
          </div>
          <Button
            onClick={analyzeRestockNeeds}
            disabled={isAnalyzing}
            className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600"
          >
            {isAnalyzing ? (
              <>
                <Brain className="mr-2 h-4 w-4 animate-pulse" />
                {t('analyzing')}
              </>
            ) : (
              <>
                <Brain className="mr-2 h-4 w-4" />
                {t('analyze_ai')}
              </>
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {suggestions.length === 0 ? (
          <div className="text-center py-8 text-slate-500 dark:text-slate-400">
            {isAnalyzing ? t('analyzing_patterns') : t('no_restock_suggestions')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-purple-900/60">
                  <TableHead className="text-slate-50">{t('product')}</TableHead>
                  <TableHead className="text-slate-50">{t('current_stock')}</TableHead>
                  <TableHead className="text-slate-50">{t('suggestion')}</TableHead>
                  <TableHead className="text-slate-50">{t('priority')}</TableHead>
                  <TableHead className="text-slate-50">{t('trend')}</TableHead>
                  <TableHead className="text-slate-50">{t('days_until_stockout')}</TableHead>
                  <TableHead className="text-slate-50">{t('actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suggestions.map((suggestion) => (
                  <TableRow key={suggestion.product.id} className="hover:bg-purple-100/10 dark:hover:bg-purple-900/20 transition-colors">
                    <TableCell>
                      <div>
                        <p className="font-medium text-slate-100 dark:text-slate-200">{suggestion.product.name}</p>
                        <p className="text-sm text-slate-400">{suggestion.product.supplier}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-100">{suggestion.product.stock}</TableCell>
                    <TableCell className="text-emerald-400 font-semibold">{suggestion.suggestedQuantity}</TableCell>
                    <TableCell>{getPriorityBadge(suggestion.priority)}</TableCell>
                    <TableCell>{getTrendIcon(suggestion.trend)}</TableCell>
                    <TableCell>
                      <span className={`font-medium ${
                        suggestion.daysUntilStockout <= 7 ? 'text-red-400' : 
                        suggestion.daysUntilStockout <= 14 ? 'text-yellow-400' : 
                        'text-green-400'
                      }`}>
                        {suggestion.daysUntilStockout} {t('days')}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => generatePurchaseOrder(suggestion)}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          {t('order')}
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="outline">
                              {t('details')}
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-white/95 dark:bg-gray-900/95">
                            <DialogHeader>
                              <DialogTitle>{t('detailed_analysis')} - {suggestion.product.name}</DialogTitle>
                              <DialogDescription>
                                {t('detailed_restock_suggestion_info')}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="font-semibold text-slate-700 dark:text-slate-300">{t('suggestion_reason')}:</p>
                                  <p className="text-slate-600 dark:text-slate-400">{suggestion.reason}</p>
                                </div>
                                <div>
                                  <p className="font-semibold text-slate-700 dark:text-slate-300">{t('average_consumption')}:</p>
                                  <p className="text-slate-600 dark:text-slate-400">{suggestion.averageConsumption.toFixed(1)} {t('units_per_day')}</p>
                                </div>
                              </div>
                              <div>
                                <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">{t('recent_movements_7_days')}:</p>
                                <div className="flex gap-2">
                                  {suggestion.lastMovements.map((movement, index) => (
                                    <Badge key={index} variant="outline">{movement}</Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RestockSuggestions;
