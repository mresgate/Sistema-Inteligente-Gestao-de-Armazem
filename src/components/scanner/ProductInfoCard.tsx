import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface ProductInfoCardProps {
  scannedCode: string;
  product: {
    name: string;
    stock: number;
    location: string;
    category: string;
  } | null;
}

const ProductInfoCard: React.FC<ProductInfoCardProps> = ({ scannedCode, product }) => {
  const { t } = useLanguage();
  return (
    <Card className="bg-white/10 dark:bg-gray-900/60 border-0 backdrop-blur-[3px] shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
      <CardHeader>
        <CardTitle className="text-lg md:text-xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
          {t('product_info')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {scannedCode && product ? (
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-blue-600 to-green-700 text-white rounded-lg">
              <h3 className="text-lg font-bold">{product.name}</h3>
              <p className="text-sm opacity-90">{t('code')}: {scannedCode}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-blue-950/80 rounded-lg">
                <p className="text-sm font-medium text-blue-300">{t('current_stock')}</p>
                <p className="text-2xl font-bold text-blue-200">{product.stock}</p>
              </div>
              <div className="p-3 bg-emerald-950/80 rounded-lg">
                <p className="text-sm font-medium text-emerald-200">{t('location')}</p>
                <p className="text-2xl font-bold text-emerald-100 font-mono">{product.location}</p>
              </div>
            </div>
            <div className="p-3 bg-slate-900/70 rounded-lg">
              <p className="text-sm font-medium text-slate-200">{t('category')}</p>
              <Badge className="mt-1 bg-blue-600">{product.category}</Badge>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            <Package className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <p>{t('scan_or_enter_barcode_to_see_info')}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductInfoCard;
