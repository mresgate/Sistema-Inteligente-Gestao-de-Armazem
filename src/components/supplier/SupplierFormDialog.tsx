import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Truck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

interface SupplierFormDialogProps {
  newSupplier: Partial<any>;
  setNewSupplier: (s: Partial<any>) => void;
  categories: string[];
  addSupplier: () => void;
}

const SupplierFormDialog = ({
  newSupplier,
  setNewSupplier,
  categories,
  addSupplier
}: SupplierFormDialogProps) => {
  const { t } = useLanguage();
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSave = () => {
    const newErrors: { [key: string]: string } = {};
    if (!newSupplier.name) newErrors.name = t('fill_required_field');
    if (!newSupplier.email) newErrors.email = t('fill_required_field');
    if (!newSupplier.phone) newErrors.phone = t('fill_required_field');
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    addSupplier();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 shadow text-white font-semibold">
          <Truck className="mr-2 h-4 w-4" /> {t('new_supplier')}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px] bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            {t('add_new_supplier')}
          </DialogTitle>
          <DialogDescription className="text-slate-600 dark:text-slate-400">
            {t('register_new_supplier_system')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right text-slate-700 dark:text-slate-300">
              {t('name')}*
            </Label>
            <Input
              id="name"
              className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={newSupplier.name || ""}
              onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
            />
            {errors.name && <span className="text-xs text-red-500 col-span-3">{errors.name}</span>}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="contact" className="text-right text-slate-700 dark:text-slate-300">
              {t('contact')}
            </Label>
            <Input
              id="contact"
              className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={newSupplier.contact || ""}
              onChange={(e) => setNewSupplier({ ...newSupplier, contact: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right text-slate-700 dark:text-slate-300">
              {t('email')}*
            </Label>
            <Input
              id="email"
              type="email"
              className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={newSupplier.email || ""}
              onChange={(e) => setNewSupplier({ ...newSupplier, email: e.target.value })}
            />
            {errors.email && <span className="text-xs text-red-500 col-span-3">{errors.email}</span>}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right text-slate-700 dark:text-slate-300">
              {t('phone')}*
            </Label>
            <Input
              id="phone"
              className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={newSupplier.phone || ""}
              onChange={(e) => setNewSupplier({ ...newSupplier, phone: e.target.value })}
            />
            {errors.phone && <span className="text-xs text-red-500 col-span-3">{errors.phone}</span>}
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="address" className="text-right text-slate-700 dark:text-slate-300">
              {t('address')}
            </Label>
            <Input
              id="address"
              className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={newSupplier.address || ""}
              onChange={(e) => setNewSupplier({ ...newSupplier, address: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right text-slate-700 dark:text-slate-300">
              {t('category')}
            </Label>
            <select
              className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background dark:bg-gray-900 dark:border-gray-700"
              value={newSupplier.category || ""}
              onChange={(e) => setNewSupplier({ ...newSupplier, category: e.target.value })}
            >
              <option value="">{t('select_category')}</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
        <Button onClick={handleSave} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
          {t('add_supplier')}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default SupplierFormDialog;
