import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Truck, Package, Calendar, Box } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  status: "active" | "inactive";
  lastDelivery: string;
  totalOrders: number;
}

const SupplierManagement = () => {
  const { toast } = useToast();
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: "1",
      name: "Ferragens Silva",
      contact: "João Silva",
      email: "joao@ferragenssilva.com",
      phone: "(11) 98765-4321",
      address: "Rua das Ferragens, 123",
      category: "Ferragens",
      status: "active",
      lastDelivery: "2024-06-14",
      totalOrders: 45
    },
    {
      id: "2",
      name: "ToolMax Ferramentas",
      contact: "Maria Santos",
      email: "maria@toolmax.com",
      phone: "(11) 91234-5678",
      address: "Av. Industrial, 456",
      category: "Ferramentas",
      status: "active",
      lastDelivery: "2024-06-13",
      totalOrders: 28
    }
  ]);

  const [newSupplier, setNewSupplier] = useState<Partial<Supplier>>({});
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["Ferragens", "Ferramentas", "Materiais", "Eletrônicos", "Segurança", "Limpeza"];

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addSupplier = () => {
    if (!newSupplier.name || !newSupplier.email || !newSupplier.phone) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive"
      });
      return;
    }

    const supplier: Supplier = {
      id: Date.now().toString(),
      name: newSupplier.name!,
      contact: newSupplier.contact || "",
      email: newSupplier.email!,
      phone: newSupplier.phone!,
      address: newSupplier.address || "",
      category: newSupplier.category || "Geral",
      status: "active",
      lastDelivery: "-",
      totalOrders: 0
    };

    setSuppliers([...suppliers, supplier]);
    setNewSupplier({});
    
    toast({
      title: "Sucesso",
      description: "Fornecedor adicionado com sucesso!"
    });
  };

  const toggleSupplierStatus = (id: string) => {
    setSuppliers(suppliers.map(supplier => {
      if (supplier.id === id) {
        return { ...supplier, status: supplier.status === "active" ? "inactive" as const : "active" as const };
      }
      return supplier;
    }));

    toast({
      title: "Status atualizado",
      description: "Status do fornecedor alterado com sucesso!"
    });
  };

  const getStatusBadge = (status: string) => {
    return (
      <Badge 
        className={status === "active" ? "bg-green-500" : "bg-gray-500"}
      >
        {status === "active" ? "Ativo" : "Inativo"}
      </Badge>
    );
  };

  const summaryStats = {
    total: suppliers.length,
    active: suppliers.filter(s => s.status === "active").length,
    totalOrders: suppliers.reduce((sum, s) => sum + s.totalOrders, 0),
    categories: new Set(suppliers.map(s => s.category)).size
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            Gestão de Fornecedores
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Cadastre, ative/desative e monitore seus principais fornecedores
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 shadow text-white font-semibold">
              <Truck className="mr-2 h-4 w-4" />
              Novo Fornecedor
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px] bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                Adicionar Novo Fornecedor
              </DialogTitle>
              <DialogDescription className="text-slate-600 dark:text-slate-400">
                Cadastre um novo fornecedor no sistema
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right text-slate-700 dark:text-slate-300">Nome*</Label>
                <Input
                  id="name"
                  className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                  value={newSupplier.name || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="contact" className="text-right text-slate-700 dark:text-slate-300">Contato</Label>
                <Input
                  id="contact"
                  className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                  value={newSupplier.contact || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, contact: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right text-slate-700 dark:text-slate-300">E-mail*</Label>
                <Input
                  id="email"
                  type="email"
                  className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                  value={newSupplier.email || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, email: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right text-slate-700 dark:text-slate-300">Telefone*</Label>
                <Input
                  id="phone"
                  className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                  value={newSupplier.phone || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right text-slate-700 dark:text-slate-300">Endereço</Label>
                <Input
                  id="address"
                  className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                  value={newSupplier.address || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, address: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right text-slate-700 dark:text-slate-300">Categoria</Label>
                <select 
                  className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background dark:bg-gray-900 dark:border-gray-700"
                  value={newSupplier.category || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, category: e.target.value})}
                >
                  <option value="">Selecione...</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
            <Button onClick={addSupplier} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
              Adicionar Fornecedor
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-900/60 dark:bg-blue-900/70 text-white border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Fornecedores</CardTitle>
            <Truck className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.total}</div>
          </CardContent>
        </Card>
        <Card className="bg-emerald-700/70 dark:bg-emerald-800/60 text-white border-0 shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ativos</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.active}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-700/80 to-pink-700/80 text-white border-0 shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pedidos</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.totalOrders}</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-orange-600/80 to-red-700/80 text-white border-0 shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categorias</CardTitle>
            <Box className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.categories}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              Lista de Fornecedores
            </CardTitle>
            <Input
              placeholder="Buscar fornecedores..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-blue-950/80 dark:border-blue-900"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-900/60">
                <TableHead className="text-slate-50">Nome</TableHead>
                <TableHead className="text-slate-50">Contato</TableHead>
                <TableHead className="text-slate-50">E-mail</TableHead>
                <TableHead className="text-slate-50">Telefone</TableHead>
                <TableHead className="text-slate-50">Categoria</TableHead>
                <TableHead className="text-slate-50">Status</TableHead>
                <TableHead className="text-slate-50">Pedidos</TableHead>
                <TableHead className="text-slate-50">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map((supplier) => (
                <TableRow key={supplier.id} className="hover:bg-blue-100/10 dark:hover:bg-blue-900/20 transition-colors">
                  <TableCell className="font-medium text-slate-100 dark:text-slate-200">{supplier.name}</TableCell>
                  <TableCell className="text-slate-100/80 dark:text-slate-300">{supplier.contact}</TableCell>
                  <TableCell className="text-slate-100/80 dark:text-slate-300">{supplier.email}</TableCell>
                  <TableCell className="text-slate-100/80 dark:text-slate-300">{supplier.phone}</TableCell>
                  <TableCell className="text-slate-100/80 dark:text-slate-300">{supplier.category}</TableCell>
                  <TableCell>{getStatusBadge(supplier.status)}</TableCell>
                  <TableCell>{supplier.totalOrders}</TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleSupplierStatus(supplier.id)}
                      className={supplier.status === "active" ? "border-red-300 text-red-600" : "border-green-300 text-green-600"}
                    >
                      {supplier.status === "active" ? "Desativar" : "Ativar"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default SupplierManagement;
