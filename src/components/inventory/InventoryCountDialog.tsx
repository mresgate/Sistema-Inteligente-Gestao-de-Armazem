
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Package } from "lucide-react";
import { InventoryItem } from "./InventoryReportTable";
import React from "react";

interface InventoryCountDialogProps {
  open: boolean;
  setOpen: (v: boolean) => void;
  inventoryItems: InventoryItem[];
  newCount: { productId: string; countedStock: number };
  setNewCount: (v: { productId: string; countedStock: number }) => void;
  updateCount: () => void;
}

const InventoryCountDialog: React.FC<InventoryCountDialogProps> = ({
  open,
  setOpen,
  inventoryItems,
  newCount,
  setNewCount,
  updateCount,
}) => (
  <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent className="sm:max-w-[425px] bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
      <DialogHeader>
        <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
          Registrar Contagem
        </DialogTitle>
        <DialogDescription className="text-slate-600 dark:text-slate-400">
          Atualize a contagem física do produto
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div>
          <Label className="text-slate-700 dark:text-slate-300">Produto</Label>
          <Select value={newCount.productId} onValueChange={(value) => setNewCount({...newCount, productId: value})}>
            <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
              <SelectValue placeholder="Selecione o produto..." />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-gray-900">
              {inventoryItems.map(item => (
                <SelectItem key={item.id} value={item.id}>
                  {item.productName} (Local: {item.location})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-slate-700 dark:text-slate-300">Quantidade Contada</Label>
          <Input
            type="number"
            min="0"
            value={newCount.countedStock}
            onChange={(e) => setNewCount({...newCount, countedStock: parseInt(e.target.value) || 0})}
            placeholder="Quantidade física contada..."
            className="bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
          />
        </div>
      </div>
      <Button onClick={updateCount} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
        Registrar Contagem
      </Button>
    </DialogContent>
  </Dialog>
);

export default InventoryCountDialog;
