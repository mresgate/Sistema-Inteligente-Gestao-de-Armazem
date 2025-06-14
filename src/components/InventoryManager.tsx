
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Controle de Inventário</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600">
              <Package className="mr-2 h-4 w-4" />
              Nova Contagem
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Contagem</DialogTitle>
              <DialogDescription>
                Atualize a contagem física do produto
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div>
                <Label>Produto</Label>
                <Select value={newCount.productId} onValueChange={(value) => setNewCount({...newCount, productId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o produto..." />
                  </SelectTrigger>
                  <SelectContent>
                    {inventoryItems.map(item => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.productName} (Local: {item.location})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Quantidade Contada</Label>
                <Input
                  type="number"
                  min="0"
                  value={newCount.countedStock}
                  onChange={(e) => setNewCount({...newCount, countedStock: parseInt(e.target.value) || 0})}
                  placeholder="Quantidade física contada..."
                />
              </div>
            </div>
            <Button onClick={updateCount} className="w-full bg-gradient-to-r from-blue-500 to-green-500">
              Registrar Contagem
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Itens</CardTitle>
            <Box className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.total}</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completos</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.completed}</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Divergências</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.discrepancies}</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.pending}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Relatório de Inventário</CardTitle>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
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
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Localização</TableHead>
                <TableHead>Estoque Sistema</TableHead>
                <TableHead>Contagem Física</TableHead>
                <TableHead>Diferença</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Última Contagem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id} className="hover:bg-slate-50">
                  <TableCell className="font-medium">{item.productName}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell className="font-mono">{item.location}</TableCell>
                  <TableCell>{item.currentStock}</TableCell>
                  <TableCell>{item.countedStock}</TableCell>
                  <TableCell>
                    <span className={`font-medium ${
                      item.difference > 0 ? 'text-green-600' : 
                      item.difference < 0 ? 'text-red-600' : 
                      'text-slate-600'
                    }`}>
                      {item.difference > 0 ? '+' : ''}{item.difference}
                    </span>
                  </TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell>{item.lastCounted}</TableCell>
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
