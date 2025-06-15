
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Package } from "lucide-react";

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
}: ProductFormDialogProps) => (
  <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent className="sm:max-w-[425px] bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
      <DialogHeader>
        <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
          Adicionar Novo Produto
        </DialogTitle>
        <DialogDescription className="text-slate-600 dark:text-slate-400">
          Cadastre um novo produto no sistema
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="name" className="text-right text-slate-700 dark:text-slate-300">Nome</Label>
          <Input
            id="name"
            className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
            value={newProduct.name || ""}
            onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="category" className="text-right text-slate-700 dark:text-slate-300">Categoria</Label>
          <Select value={newProduct.category} onValueChange={(value) => setNewProduct({...newProduct, category: value})}>
            <SelectTrigger className="col-span-3 bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
              <SelectValue placeholder="Selecione..." />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-gray-900">
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="barcode" className="text-right text-slate-700 dark:text-slate-300">Código</Label>
          <Input
            id="barcode"
            className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
            value={newProduct.barcode || ""}
            onChange={(e) => setNewProduct({...newProduct, barcode: e.target.value})}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="minStock" className="text-right text-slate-700 dark:text-slate-300">Est. Mín.</Label>
          <Input
            id="minStock"
            type="number"
            className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
            value={newProduct.minStock || ""}
            onChange={(e) => setNewProduct({...newProduct, minStock: parseInt(e.target.value)})}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="price" className="text-right text-slate-700 dark:text-slate-300">Preço</Label>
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
      <Button onClick={addProduct} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
        Adicionar Produto
      </Button>
    </DialogContent>
  </Dialog>
);

export default ProductFormDialog;
