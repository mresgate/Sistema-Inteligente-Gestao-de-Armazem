import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone, MapPin, Calendar, Package, TrendingUp, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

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

interface SupplierDetailsModalProps {
  supplier: Supplier | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SupplierDetailsModal = ({ supplier, open, onOpenChange }: SupplierDetailsModalProps) => {
  const { toast } = useToast();
  const { t } = useLanguage();

  if (!supplier) return null;

  const getStatusInfo = () => {
    return supplier.status === "active" 
      ? { label: t('active'), color: "bg-green-600" }
      : { label: t('inactive'), color: "bg-red-600" };
  };

  const statusInfo = getStatusInfo();

  // Dados simulados para demonstração
  const supplierMetrics = {
    reliability: Math.floor(Math.random() * 20) + 80, // 80-100%
    avgDeliveryTime: Math.floor(Math.random() * 5) + 3, // 3-8 dias
    onTimeDeliveries: Math.floor(Math.random() * 15) + 85, // 85-100%
    totalProducts: Math.floor(Math.random() * 50) + 10, // 10-60 produtos
    rating: (Math.random() * 1.5 + 3.5).toFixed(1), // 3.5-5.0
  };

  const recentOrders = [
    { date: "2024-06-15", amount: "R$ 2.340,50", status: "Entregue" },
    { date: "2024-06-10", amount: "R$ 1.875,20", status: "Entregue" },
    { date: "2024-06-05", amount: "R$ 3.120,80", status: "Em Trânsito" },
    { date: "2024-05-28", amount: "R$ 1.560,30", status: "Entregue" },
  ];

  const handleSendEmail = () => {
    // Log da auditoria
    console.log(`[AUDIT LOG] Tentativa de envio de email para fornecedor ${supplier.name} (${supplier.email})`);
    
    // Simular envio de email
    const emailSubject = `Contato - ${supplier.name}`;
    const emailBody = `Olá ${supplier.contact}, gostaríamos de entrar em contato sobre nossos pedidos.`;
    
    if (window.navigator && 'mailto' in window) {
      window.location.href = `mailto:${supplier.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    }
    
    toast({
      title: "E-mail Iniciado",
      description: `Abrindo cliente de e-mail para ${supplier.email}`,
    });
  };

  const handleNewOrder = () => {
    // Log da auditoria
    console.log(`[AUDIT LOG] Novo pedido iniciado para fornecedor ${supplier.name} (ID: ${supplier.id})`);
    
    toast({
      title: "Novo Pedido",
      description: `Iniciando novo pedido para ${supplier.name}`,
    });
    
    // Aqui você pode implementar a navegação para a tela de pedidos
    // ou abrir um modal de novo pedido
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] bg-white/95 dark:bg-gray-900/95 border-0 shadow-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            {t('supplier_details')}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informações Básicas */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <User className="h-6 w-6 text-blue-500" />
                <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    {supplier.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {t('category')}: {supplier.category}
                  </p>
                </div>
              </div>
              <Badge className={`${statusInfo.color} text-white`}>
                {statusInfo.label}
              </Badge>
            </div>

            <Separator />

            {/* Informações de Contato */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('contact_person')}</p>
                    <p className="text-slate-600 dark:text-slate-400">{supplier.contact}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('email')}</p>
                    <p className="text-blue-600 dark:text-blue-400">{supplier.email}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('phone')}</p>
                    <p className="text-slate-600 dark:text-slate-400">{supplier.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('address')}</p>
                    <p className="text-slate-600 dark:text-slate-400">{supplier.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Métricas de Performance */}
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">{t('performance_metrics')}</h4>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{supplierMetrics.reliability}%</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t('reliability')}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{supplierMetrics.avgDeliveryTime}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t('average_days')}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">{supplierMetrics.onTimeDeliveries}%</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t('on_time_deliveries')}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-orange-600">{supplier.totalOrders}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t('total_orders')}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-cyan-600">{supplierMetrics.totalProducts}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t('supplied_products')}</p>
                </div>
                <div className="text-center flex items-center justify-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <p className="text-2xl font-bold text-yellow-600">{supplierMetrics.rating}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 ml-1">{t('rating')}</p>
                </div>
              </div>
            </div>

            {/* Informações de Entrega */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-slate-600" />
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Última Entrega</p>
                  <p className="text-lg font-semibold text-slate-600 dark:text-slate-400">
                    {supplier.lastDelivery !== "-" ? new Date(supplier.lastDelivery).toLocaleDateString('pt-BR') : "Nenhuma entrega"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Package className="h-5 w-5 text-slate-600" />
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Próxima Entrega Estimada</p>
                  <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                    {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Histórico de Pedidos Recentes */}
            <div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">Pedidos Recentes</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {recentOrders.map((order, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {new Date(order.date).toLocaleDateString('pt-BR')}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{order.amount}</p>
                    </div>
                    <Badge variant={order.status === "Entregue" ? "default" : order.status === "Em Trânsito" ? "secondary" : "outline"}>
                      {order.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Ações */}
            <Separator />
            <div className="flex gap-3">
              <Button 
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                onClick={handleSendEmail}
              >
                <Mail className="mr-2 h-4 w-4" />
                Enviar E-mail
              </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={handleNewOrder}
              >
                <Package className="mr-2 h-4 w-4" />
                Novo Pedido
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SupplierDetailsModal;
