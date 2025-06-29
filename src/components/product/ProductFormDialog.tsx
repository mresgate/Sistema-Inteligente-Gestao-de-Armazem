import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Package } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

interface ProductFormDialogProps {
  open: boolean;
  setOpen: (v: boolean) => void;
  categories: string[];
  newProduct: Partial<any>;
  setNewProduct: (v: Partial<any>) => void;
  addProduct: () => void;
}

const ProductFormDialog = ({
  open,
  setOpen,
  categories,
  newProduct,
  setNewProduct,
  addProduct
}: ProductFormDialogProps) => {
  const { t } = useLanguage();
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSave = () => {
    const newErrors: { [key: string]: string } = {};
    if (!newProduct.name) newErrors.name = t('fill_required_field');
    if (!newProduct.category) newErrors.category = t('fill_required_field');
    if (!newProduct.barcode) newErrors.barcode = t('fill_required_field');
    if (newProduct.minStock < 0) newErrors.minStock = t('fill_required_field');
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    addProduct();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px] bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            {t('add_new_product')}
          </DialogTitle>
          <DialogDescription className="text-slate-600 dark:text-slate-400">
            {t('register_new_product_system')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right text-slate-700 dark:text-slate-300">{t('product_name')}</Label>
            <Input
              id="name"
              className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={newProduct.name || ""}
              onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
            />
            {errors.name && <span className="text-xs text-red-500 col-span-3">{errors.name}</span>}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right text-slate-700 dark:text-slate-300">{t('category')}</Label>
            <Select value={newProduct.category} onValueChange={(value) => setNewProduct({...newProduct, category: value})}>
              <SelectTrigger className="col-span-3 bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                <SelectValue placeholder={t('select_category')} />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-900">
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{t(cat)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <span className="text-xs text-red-500 col-span-3">{errors.category}</span>}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="barcode" className="text-right text-slate-700 dark:text-slate-300">{t('code')}</Label>
            <Input
              id="barcode"
              className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={newProduct.barcode || ""}
              onChange={(e) => setNewProduct({...newProduct, barcode: e.target.value})}
            />
            {errors.barcode && <span className="text-xs text-red-500 col-span-3">{errors.barcode}</span>}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="minStock" className="text-right text-slate-700 dark:text-slate-300">{t('min_stock')}</Label>
            <Input
              id="minStock"
              type="number"
              className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={newProduct.minStock || ""}
              onChange={(e) => setNewProduct({...newProduct, minStock: parseInt(e.target.value)})}
            />
            {errors.minStock && <span className="text-xs text-red-500 col-span-3">{errors.minStock}</span>}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="price" className="text-right text-slate-700 dark:text-slate-300">{t('price')}</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={newProduct.price || ""}
              onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
            />
          </div>
        </div>
        <Button onClick={handleSave} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
          {t('add_product')}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default ProductFormDialog;
