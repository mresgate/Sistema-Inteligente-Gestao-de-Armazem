import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Package, Box, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import InventorySummaryCards from "./inventory/InventorySummaryCards";
import InventoryReportTable, { InventoryItem as InventoryItemType } from "./inventory/InventoryReportTable";
import InventoryCountDialog from "./inventory/InventoryCountDialog";
import InventoryDetailsModal from "./inventory/InventoryDetailsModal";
import { useLanguage } from "@/contexts/LanguageContext";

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

const InventoryManager = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([
    {
      id: "1",
      productName: t('product_screws_m6_20mm'),
      category: t('ferragens'),
      location: "A-1-01",
      currentStock: 500,
      countedStock: 485,
      difference: -15,
      lastCounted: "2024-06-14",
      status: "discrepancy"
    },
    {
      id: "2",
      productName: t('product_phillips_screwdriver_2'),
      category: t('ferramentas'),
      location: "B-2-03",
      currentStock: 25,
      countedStock: 25,
      difference: 0,
      lastCounted: "2024-06-14",
      status: "completed"
    }
  ]);

  const [newCount, setNewCount] = useState({ productId: "", countedStock: 0 });
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [countDialogOpen, setCountDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [inventoryDetailsOpen, setInventoryDetailsOpen] = useState(false);

  const filteredItems = inventoryItems.filter(item => 
    filterStatus === "all" || item.status === filterStatus
  );

  const updateCount = () => {
    if (!newCount.productId || newCount.countedStock < 0) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos corretamente",
        variant: "destructive"
      });
      return;
    }

    setInventoryItems(items =>
      items.map(item => {
        if (item.id === newCount.productId) {
          const difference = newCount.countedStock - item.currentStock;
          return {
            ...item,
            countedStock: newCount.countedStock,
            difference,
            lastCounted: new Date().toISOString().split('T')[0],
            status: difference === 0 ? "completed" as const : "discrepancy" as const
          };
        }
        return item;
      })
    );

    setNewCount({ productId: "", countedStock: 0 });
    
    toast({
      title: "Sucesso",
      description: "Contagem atualizada com sucesso!"
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500">{t('complete_badge')}</Badge>;
      case "discrepancy":
        return <Badge variant="destructive">{t('discrepancy_badge')}</Badge>;
      case "pending":
        return <Badge variant="secondary">{t('pending_badge')}</Badge>;
      default:
        return <Badge variant="outline">-</Badge>;
    }
  };

  const summaryStats = {
    total: inventoryItems.length,
    completed: inventoryItems.filter(item => item.status === "completed").length,
    discrepancies: inventoryItems.filter(item => item.status === "discrepancy").length,
    pending: inventoryItems.filter(item => item.status === "pending").length
  };

  const handleItemClick = (item: InventoryItem) => {
    setSelectedItem(item);
    setInventoryDetailsOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            {t('inventory_management')}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            {t('perform_physical_counts')}
          </p>
        </div>
        {/* Diálogo Nova Contagem refatorado */}
        <Button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 shadow text-white font-semibold"
          onClick={() => setCountDialogOpen(true)}
        >
          <Package className="mr-2 h-4 w-4" />
          {t('new_count')}
        </Button>
        <InventoryCountDialog
          open={countDialogOpen}
          setOpen={setCountDialogOpen}
          inventoryItems={inventoryItems}
          newCount={newCount}
          setNewCount={setNewCount}
          updateCount={updateCount}
        />
      </div>

      {/* Cards resumo */}
      <InventorySummaryCards summaryStats={summaryStats} />

      <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader>
          <div className="flex justify-between items-center gap-3">
            <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              {t('inventory_report')}
            </CardTitle>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48 bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-900">
                <SelectItem value="all">{t('all_status')}</SelectItem>
                <SelectItem value="completed">{t('completed_status')}</SelectItem>
                <SelectItem value="discrepancy">{t('discrepancy_status')}</SelectItem>
                <SelectItem value="pending">{t('pending_status')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <InventoryReportTable
            items={filteredItems as InventoryItemType[]}
            getStatusBadge={getStatusBadge}
            onItemClick={handleItemClick}
          />
        </CardContent>
      </Card>

      {/* Modal de Detalhes do Inventário */}
      <InventoryDetailsModal
        item={selectedItem}
        open={inventoryDetailsOpen}
        onOpenChange={setInventoryDetailsOpen}
      />
    </div>
  );
};

export default InventoryManager;
