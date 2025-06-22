
import { useState } from "react";
import SupplierFormDialog from "./supplier/SupplierFormDialog";
import SupplierSummaryCards from "./supplier/SupplierSummaryCards";
import SupplierTable from "./supplier/SupplierTable";
import SupplierDetailsModal from "./supplier/SupplierDetailsModal";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { auditLog } from "./audit/AuditLogService";
import { notificationService } from "./notifications/NotificationService";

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
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [supplierDetailsOpen, setSupplierDetailsOpen] = useState(false);
  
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
    
    // Log de auditoria
    auditLog.logAction({
      userId: "user123", // Em produção, pegar do contexto de autenticação
      userName: "Usuário Atual",
      action: "Criar Fornecedor",
      entityType: "supplier",
      entityId: supplier.id,
      entityName: supplier.name,
      metadata: {
        category: supplier.category,
        email: supplier.email,
        phone: supplier.phone
      }
    });

    // Notificação
    notificationService.addNotification({
      title: "Fornecedor Adicionado",
      message: `O fornecedor ${supplier.name} foi adicionado com sucesso`,
      type: "success",
      category: "supplier"
    });
    
    toast({
      title: "Sucesso",
      description: "Fornecedor adicionado com sucesso!"
    });
  };

  const toggleSupplierStatus = (id: string) => {
    const supplier = suppliers.find(s => s.id === id);
    if (!supplier) return;

    const oldStatus = supplier.status;
    const newStatus = supplier.status === "active" ? "inactive" as const : "active" as const;
    
    setSuppliers(suppliers.map(supplier => {
      if (supplier.id === id) {
        return { ...supplier, status: newStatus };
      }
      return supplier;
    }));

    // Log de auditoria
    auditLog.logAction({
      userId: "user123",
      userName: "Usuário Atual",
      action: "Alterar Status do Fornecedor",
      entityType: "supplier",
      entityId: supplier.id,
      entityName: supplier.name,
      changes: {
        status: { old: oldStatus, new: newStatus }
      }
    });

    // Notificação
    notificationService.addNotification({
      title: "Status do Fornecedor Alterado",
      message: `O fornecedor ${supplier.name} foi ${newStatus === 'active' ? 'ativado' : 'desativado'}`,
      type: "info",
      category: "supplier"
    });
    
    toast({
      title: "Status atualizado",
      description: "Status do fornecedor alterado com sucesso!"
    });
  };

  const handleSupplierClick = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setSupplierDetailsOpen(true);

    // Log de auditoria para visualização
    auditLog.logAction({
      userId: "user123",
      userName: "Usuário Atual",
      action: "Visualizar Detalhes do Fornecedor",
      entityType: "supplier",
      entityId: supplier.id,
      entityName: supplier.name
    });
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
        <SupplierFormDialog
          newSupplier={newSupplier}
          setNewSupplier={setNewSupplier}
          categories={categories}
          addSupplier={addSupplier}
        />
      </div>
      <SupplierSummaryCards summaryStats={summaryStats} />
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
          <SupplierTable
            filteredSuppliers={filteredSuppliers}
            toggleSupplierStatus={toggleSupplierStatus}
            onSupplierClick={handleSupplierClick}
          />
        </CardContent>
      </Card>

      {/* Modal de Detalhes do Fornecedor */}
      <SupplierDetailsModal
        supplier={selectedSupplier}
        open={supplierDetailsOpen}
        onOpenChange={setSupplierDetailsOpen}
      />
    </div>
  );
};

export default SupplierManagement;
