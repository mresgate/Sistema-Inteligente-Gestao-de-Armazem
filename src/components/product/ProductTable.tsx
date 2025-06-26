import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useLanguage } from "@/contexts/LanguageContext";

interface ProductTableProps {
  products: any[];
  searchTerm: string;
  setSearchTerm: (t: string) => void;
  filteredProducts: any[];
}

const ProductTable = ({
  products,
  searchTerm,
  setSearchTerm,
  filteredProducts
}: ProductTableProps) => {
  const { t } = useLanguage();
  return (
    <div className="bg-white/10 dark:bg-gray-900/70 backdrop-blur-[3px] border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 px-6 pt-6">
        <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
          {t('product_list')} ({filteredProducts.length} {t('items')})
        </span>
        <input
          placeholder={t('search_products')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700 py-2 px-3 rounded"
          type="text"
        />
      </div>
      <div className="p-4">
        <div className="overflow-x-auto rounded-lg">
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-900/60">
                <TableHead className="text-slate-50">{t('name')}</TableHead>
                <TableHead className="text-slate-50">{t('category')}</TableHead>
                <TableHead className="text-slate-50">{t('barcode')}</TableHead>
                <TableHead className="text-slate-50">{t('stock')}</TableHead>
                <TableHead className="text-slate-50">{t('status')}</TableHead>
                <TableHead className="text-slate-50">{t('price')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id} className="hover:bg-blue-100/10 dark:hover:bg-blue-900/20 transition-colors">
                  <TableCell className="font-medium text-slate-100 dark:text-slate-200">{product.name}</TableCell>
                  <TableCell className="text-slate-100/80 dark:text-slate-300">{t(product.category)}</TableCell>
                  <TableCell className="font-mono text-blue-300/90 text-sm dark:text-blue-200">{product.barcode}</TableCell>
                  <TableCell className="text-emerald-400 font-semibold">{product.stock}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={product.stock <= product.minStock ? "destructive" : "default"}
                      className={product.stock <= product.minStock ? "bg-red-600 text-white" : "bg-green-600 text-white"}
                    >
                      {product.stock <= product.minStock ? t('low_stock') : t('ok_stock')}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-100 dark:text-slate-200">R$ {product.price.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default ProductTable;
