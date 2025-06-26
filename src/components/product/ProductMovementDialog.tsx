import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface ProductMovementDialogProps {
  open: boolean;
  setOpen: (v: boolean) => void;
  products: any[];
  movement: { productId: string; type: string; quantity: number; reason: string };
  setMovement: (m: any) => void;
  handleMovement: () => void;
}

const ProductMovementDialog = ({
  open,
  setOpen,
  products,
  movement,
  setMovement,
  handleMovement
}: ProductMovementDialogProps) => {
  const { t } = useLanguage();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            {t('register_movement')}
          </DialogTitle>
          <DialogDescription className="text-slate-600 dark:text-slate-400">
            {t('product_entry_exit')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div>
            <Label className="text-slate-700 dark:text-slate-300">{t('product')}</Label>
            <Select value={movement.productId} onValueChange={(value: string) => setMovement({...movement, productId: value})}>
              <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                <SelectValue placeholder={t('select_product')} />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-900">
                {products.map(product => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name} ({t('stock')}: {product.stock})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-slate-700 dark:text-slate-300">{t('type')}</Label>
            <Select value={movement.type} onValueChange={(value: string) => setMovement({...movement, type: value})}>
              <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-900">
                <SelectItem value="entrada">{t('entry')}</SelectItem>
                <SelectItem value="saida">{t('exit')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-slate-700 dark:text-slate-300">{t('quantity')}</Label>
            <Input
              type="number"
              className="bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={movement.quantity}
              onChange={(e) => setMovement({...movement, quantity: parseInt(e.target.value)})}
            />
          </div>
          <div>
            <Label className="text-slate-700 dark:text-slate-300">{t('reason')}</Label>
            <Input
              className="bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
              value={movement.reason}
              onChange={(e) => setMovement({...movement, reason: e.target.value})}
              placeholder={t('movement_reason')}
            />
          </div>
        </div>
        <Button onClick={handleMovement} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
          {t('register_movement')}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default ProductMovementDialog;
