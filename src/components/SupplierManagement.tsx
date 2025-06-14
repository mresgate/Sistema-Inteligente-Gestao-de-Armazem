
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Gestão de Fornecedores</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600">
              <Truck className="mr-2 h-4 w-4" />
              Novo Fornecedor
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>Adicionar Novo Fornecedor</DialogTitle>
              <DialogDescription>
                Cadastre um novo fornecedor no sistema
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Nome*</Label>
                <Input
                  id="name"
                  className="col-span-3"
                  value={newSupplier.name || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="contact" className="text-right">Contato</Label>
                <Input
                  id="contact"
                  className="col-span-3"
                  value={newSupplier.contact || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, contact: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">E-mail*</Label>
                <Input
                  id="email"
                  type="email"
                  className="col-span-3"
                  value={newSupplier.email || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, email: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">Telefone*</Label>
                <Input
                  id="phone"
                  className="col-span-3"
                  value={newSupplier.phone || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">Endereço</Label>
                <Input
                  id="address"
                  className="col-span-3"
                  value={newSupplier.address || ""}
                  onChange={(e) => setNewSupplier({...newSupplier, address: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">Categoria</Label>
                <select 
                  className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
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
            <Button onClick={addSupplier} className="w-full bg-gradient-to-r from-blue-500 to-green-500">
              Adicionar Fornecedor
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Fornecedores</CardTitle>
            <Truck className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.total}</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ativos</CardTitle>
            <Package className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.active}</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pedidos</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.totalOrders}</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categorias</CardTitle>
            <Box className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaryStats.categories}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Lista de Fornecedores</CardTitle>
            <Input
              placeholder="Buscar fornecedores..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>E-mail</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Pedidos</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map((supplier) => (
                <TableRow key={supplier.id} className="hover:bg-slate-50">
                  <TableCell className="font-medium">{supplier.name}</TableCell>
                  <TableCell>{supplier.contact}</TableCell>
                  <TableCell>{supplier.email}</TableCell>
                  <TableCell>{supplier.phone}</TableCell>
                  <TableCell>{supplier.category}</TableCell>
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
