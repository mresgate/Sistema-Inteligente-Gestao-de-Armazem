import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Package, MapPin, DollarSign, Calendar, User, Barcode } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Product {
  id: string;
  name: string;
  category: string;
  barcode: string;
  stock: number;
  minStock: number;
  price: number;
  supplier: string;
  location: string;
}

interface ProductDetailsModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProductDetailsModal = ({ product, open, onOpenChange }: ProductDetailsModalProps) => {
  const { t } = useLanguage();
  
  if (!product) return null;

  const getStockStatus = () => {
    if (product.stock === 0) return { label: t('no_stock'), color: "bg-red-600" };
    if (product.stock <= product.minStock) return { label: t('low_stock'), color: "bg-yellow-600" };
    return { label: t('ok_stock'), color: "bg-green-600" };
  };

  const stockStatus = getStockStatus();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-white/95 dark:bg-gray-900/95 border-0 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            {t('product_details')}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informações Básicas */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Package className="h-6 w-6 text-blue-500" />
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {t('category')}: {product.category}
                </p>
              </div>
            </div>

            <Separator />

            {/* Código de Barras */}
            <div className="flex items-center gap-3">
              <Barcode className="h-5 w-5 text-slate-600" />
              <div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('barcode')}</p>
                <p className="font-mono text-blue-600 dark:text-blue-400">{product.barcode}</p>
              </div>
            </div>

            {/* Estoque */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('current_stock')}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-2xl font-bold text-emerald-600">{product.stock}</p>
                      <Badge className={`${stockStatus.color} text-white`}>
                        {stockStatus.label}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('min_stock')}</p>
                  <p className="text-lg font-semibold text-slate-600 dark:text-slate-400">{product.minStock}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <DollarSign className="h-5 w-5 text-slate-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('unit_price')}</p>
                    <p className="text-2xl font-bold text-green-600">
                      R$ {product.price.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('total_stock_value')}</p>
                  <p className="text-lg font-semibold text-slate-600 dark:text-slate-400">
                    R$ {(product.stock * product.price).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Localização e Fornecedor */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-slate-600" />
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('location')}</p>
                  <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">{product.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-slate-600" />
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('supplier')}</p>
                  <p className="text-lg font-semibold text-slate-600 dark:text-slate-400">{product.supplier}</p>
                </div>
              </div>
            </div>

            {/* Métricas Simuladas */}
            <Separator />
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">{t('last_30_days_metrics')}</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-blue-600">{Math.floor(Math.random() * 50) + 10}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t('movements')}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{Math.floor(Math.random() * 200) + 50}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t('entries')}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">{Math.floor(Math.random() * 150) + 30}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t('exits')}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-600">{(Math.random() * 20 + 5).toFixed(1)}%</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{t('turnover')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailsModal;
