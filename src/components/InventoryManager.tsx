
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
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([
    {
      id: "1",
      productName: "Parafusos M6 x 20mm",
      category: "Ferragens",
      location: "A-1-01",
      currentStock: 500,
      countedStock: 485,
      difference: -15,
      lastCounted: "2024-06-14",
      status: "discrepancy"
    },
    {
      id: "2",
      productName: "Chave Phillips #2",
      category: "Ferramentas",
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
        return <Badge className="bg-green-500">Completo</Badge>;
      case "discrepancy":
        return <Badge variant="destructive">Divergência</Badge>;
      case "pending":
        return <Badge variant="secondary">Pendente</Badge>;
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            Controle de Inventário
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Realize contagens físicas, monitore discrepâncias e mantenha seu estoque alinhado.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 shadow text-white font-semibold">
              <Package className="mr-2 h-4 w-4" />
              Nova Contagem
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                Registrar Contagem
              </DialogTitle>
              <DialogDescription className="text-slate-600 dark:text-slate-400">
                Atualize a contagem física do produto
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <Label className="text-slate-700 dark:text-slate-300">Produto</Label>
                <Select value={newCount.productId} onValueChange={(value) => setNewCount({...newCount, productId: value})}>
                  <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                    <SelectValue placeholder="Selecione o produto..." />
                  </SelectTrigger>
                  <SelectContent className="bg-white dark:bg-gray-900">
                    {inventoryItems.map(item => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.productName} (Local: {item.location})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-slate-700 dark:text-slate-300">Quantidade Contada</Label>
                <Input
                  type="number"
                  min="0"
                  value={newCount.countedStock}
                  onChange={(e) => setNewCount({...newCount, countedStock: parseInt(e.target.value) || 0})}
                  placeholder="Quantidade física contada..."
                  className="bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                />
              </div>
            </div>
            <Button onClick={updateCount} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
              Registrar Contagem
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* PADRÃO DE CARD */}
        <Card className="bg-blue-900/60 dark:bg-blue-900/70 text-white border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
          <CardHeader className="space-y-0 pb-1">
            <CardTitle className="text-sm font-medium">Total de Itens</CardTitle>
            <Box className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.total}</div>
          </CardContent>
        </Card>
        <Card className="bg-emerald-700/70 dark:bg-emerald-800/60 text-white border-0 shadow-2xl">
          <CardHeader className="space-y-0 pb-1">
            <CardTitle className="text-sm font-medium">Completos</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.completed}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-orange-600/80 to-red-700/90 text-white border-0 shadow-2xl">
          <CardHeader className="space-y-0 pb-1">
            <CardTitle className="text-sm font-medium">Divergências</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.discrepancies}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-700/80 to-blue-900/80 text-white border-0 shadow-2xl">
          <CardHeader className="space-y-0 pb-1">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.pending}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader>
          <div className="flex justify-between items-center gap-3">
            <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              Relatório de Inventário
            </CardTitle>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48 bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-900">
                <SelectItem value="all">Todos os Status</SelectItem>
                <SelectItem value="completed">Completos</SelectItem>
                <SelectItem value="discrepancy">Divergências</SelectItem>
                <SelectItem value="pending">Pendentes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-900/60">
                <TableHead className="text-slate-50">Produto</TableHead>
                <TableHead className="text-slate-50">Categoria</TableHead>
                <TableHead className="text-slate-50">Localização</TableHead>
                <TableHead className="text-slate-50">Estoque Sistema</TableHead>
                <TableHead className="text-slate-50">Contagem Física</TableHead>
                <TableHead className="text-slate-50">Diferença</TableHead>
                <TableHead className="text-slate-50">Status</TableHead>
                <TableHead className="text-slate-50">Última Contagem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id} className="hover:bg-blue-100/10 dark:hover:bg-blue-900/20 transition-colors">
                  <TableCell className="font-medium text-slate-100 dark:text-slate-200">{item.productName}</TableCell>
                  <TableCell className="text-slate-100/80 dark:text-slate-300">{item.category}</TableCell>
                  <TableCell className="font-mono text-blue-300/90 text-sm dark:text-blue-200">{item.location}</TableCell>
                  <TableCell className="text-emerald-400 font-semibold">{item.currentStock}</TableCell>
                  <TableCell className="text-slate-100 dark:text-slate-200">{item.countedStock}</TableCell>
                  <TableCell>
                    <span className={`font-medium ${
                      item.difference > 0 ? 'text-green-400' : 
                      item.difference < 0 ? 'text-red-400' : 
                      'text-slate-100'
                    }`}>
                      {item.difference > 0 ? '+' : ''}{item.difference}
                    </span>
                  </TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell className="text-slate-100/80 dark:text-slate-300">{item.lastCounted}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default InventoryManager;

