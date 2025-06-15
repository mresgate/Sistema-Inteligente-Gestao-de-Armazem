
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Truck } from "lucide-react";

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
}: SupplierFormDialogProps) => (
  <Dialog>
    <DialogTrigger asChild>
      <Button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 shadow text-white font-semibold">
        <Truck className="mr-2 h-4 w-4" /> Novo Fornecedor
      </Button>
    </DialogTrigger>
    <DialogContent className="sm:max-w-[525px] bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
      <DialogHeader>
        <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
          Adicionar Novo Fornecedor
        </DialogTitle>
        <DialogDescription className="text-slate-600 dark:text-slate-400">
          Cadastre um novo fornecedor no sistema
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="name" className="text-right text-slate-700 dark:text-slate-300">
            Nome*
          </Label>
          <Input
            id="name"
            className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
            value={newSupplier.name || ""}
            onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="contact" className="text-right text-slate-700 dark:text-slate-300">
            Contato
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
            E-mail*
          </Label>
          <Input
            id="email"
            type="email"
            className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
            value={newSupplier.email || ""}
            onChange={(e) => setNewSupplier({ ...newSupplier, email: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="phone" className="text-right text-slate-700 dark:text-slate-300">
            Telefone*
          </Label>
          <Input
            id="phone"
            className="col-span-3 bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
            value={newSupplier.phone || ""}
            onChange={(e) => setNewSupplier({ ...newSupplier, phone: e.target.value })}
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="address" className="text-right text-slate-700 dark:text-slate-300">
            Endereço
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
            Categoria
          </Label>
          <select
            className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background dark:bg-gray-900 dark:border-gray-700"
            value={newSupplier.category || ""}
            onChange={(e) => setNewSupplier({ ...newSupplier, category: e.target.value })}
          >
            <option value="">Selecione...</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Button onClick={addSupplier} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
        Adicionar Fornecedor
      </Button>
    </DialogContent>
  </Dialog>
);

export default SupplierFormDialog;
