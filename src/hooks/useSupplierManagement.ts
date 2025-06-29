import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { auditLog } from "@/components/audit/AuditLogService";
import { notificationService } from "@/components/notifications/NotificationService";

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

export const useSupplierManagement = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: "1",
      name: t('supplier_ferragens_silva'),
      contact: "João Silva",
      email: "joao@ferragenssilva.com",
      phone: "(11) 98765-4321",
      address: "Rua das Ferragens, 123",
      category: t('ferragens'),
      status: "active",
      lastDelivery: "2024-06-14",
      totalOrders: 45
    },
    {
      id: "2",
      name: t('supplier_toolmax_ferramentas'),
      contact: "Maria Santos",
      email: "maria@toolmax.com",
      phone: "(11) 91234-5678",
      address: "Av. Industrial, 456",
      category: t('ferramentas'),
      status: "active",
      lastDelivery: "2024-06-13",
      totalOrders: 28
    }
  ]);
  
  const [newSupplier, setNewSupplier] = useState<Partial<Supplier>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [supplierDetailsOpen, setSupplierDetailsOpen] = useState(false);
  
  const categories = [t('ferragens'), t('ferramentas'), t('materials'), t('electronics'), t('seguranca'), t('cleaning')];
  
  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addSupplier = () => {
    if (!newSupplier.name || !newSupplier.email || !newSupplier.phone) {
      toast({
        title: t('error'),
        description: t('fill_required_fields'),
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
      title: t('supplier_added'),
      message: t('supplier_added_success'),
      type: "success",
      category: "supplier"
    });
    
    toast({
      title: t('success'),
      description: t('supplier_added_success_toast')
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
      title: t('supplier_status_changed'),
      message: t('supplier_status_changed_msg'),
      type: "info",
      category: "supplier"
    });
    
    toast({
      title: t('status_updated'),
      description: t('supplier_status_changed_success')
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

  return {
    // State
    suppliers,
    newSupplier,
    setNewSupplier,
    searchTerm,
    setSearchTerm,
    selectedSupplier,
    supplierDetailsOpen,
    setSupplierDetailsOpen,
    
    // Data
    categories,
    filteredSuppliers,
    summaryStats,
    
    // Handlers
    addSupplier,
    toggleSupplierStatus,
    handleSupplierClick,
  };
}; 