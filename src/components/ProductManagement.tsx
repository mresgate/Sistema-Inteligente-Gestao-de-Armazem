
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, ArrowUp, ArrowDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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

const ProductManagement = () => {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Parafusos M6 x 20mm",
      category: "Ferragens",
      barcode: "1234567890123",
      stock: 500,
      minStock: 100,
      price: 0.15,
      supplier: "Ferragens Silva",
      location: "A-1-01"
    },
    {
      id: "2",
      name: "Chave Phillips #2",
      category: "Ferramentas",
      barcode: "2345678901234",
      stock: 25,
      minStock: 10,
      price: 12.50,
      supplier: "ToolMax",
      location: "B-2-03"
    }
  ]);

  const [newProduct, setNewProduct] = useState<Partial<Product>>({});
  const [movement, setMovement] = useState({ productId: "", type: "entrada", quantity: 0, reason: "" });
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["Ferragens", "Ferramentas", "Materiais", "Eletrônicos", "Segurança"];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.barcode.includes(searchTerm)
  );

  const addProduct = () => {
    if (!newProduct.name || !newProduct.category || !newProduct.barcode) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive"
      });
      return;
    }

    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name!,
      category: newProduct.category!,
      barcode: newProduct.barcode!,
      stock: newProduct.stock || 0,
      minStock: newProduct.minStock || 0,
      price: newProduct.price || 0,
      supplier: newProduct.supplier || "",
      location: newProduct.location || ""
    };

    setProducts([...products, product]);
    setNewProduct({});
    
    toast({
      title: "Sucesso",
      description: "Produto adicionado com sucesso!"
    });
  };

  const handleMovement = () => {
    if (!movement.productId || !movement.quantity) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos",
        variant: "destructive"
      });
      return;
    }

    setProducts(products.map(product => {
      if (product.id === movement.productId) {
        const newStock = movement.type === "entrada" 
          ? product.stock + movement.quantity
          : product.stock - movement.quantity;
        
        if (newStock < 0) {
          toast({
            title: "Erro",
            description: "Estoque insuficiente para esta saída",
            variant: "destructive"
          });
          return product;
        }

        return { ...product, stock: newStock };
      }
      return product;
    }));

    setMovement({ productId: "", type: "entrada", quantity: 0, reason: "" });
    
    toast({
      title: "Sucesso",
      description: `${movement.type === "entrada" ? "Entrada" : "Saída"} registrada com sucesso!`
    });
  };

  // NOVO VISUAL PADRONIZADO - Inspirado em Relatórios Fiscais
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            Gestão de Produtos
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">Cadastre, movimente e monitore os produtos do estoque</p>
        </div>
        <div className="flex gap-3">
          {/* Diálogo para Novo Produto */}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 shadow text-white font-semibold">
                <Package className="mr-2 h-4 w-4" />
                Novo Produto
              </Button>
            </DialogTrigger>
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

          {/* Diálogo para Movimentação */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-blue-400 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/40 font-semibold">
                <ArrowUp className="mr-2 h-4 w-4" />
                Movimentação
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-white/90 dark:bg-gray-900/95 border-0 shadow-2xl">
              <DialogHeader>
                <DialogTitle className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                  Registrar Movimentação
                </DialogTitle>
                <DialogDescription className="text-slate-600 dark:text-slate-400">
                  Entrada ou saída de produtos
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Produto</Label>
                  <Select value={movement.productId} onValueChange={(value) => setMovement({...movement, productId: value})}>
                    <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                      <SelectValue placeholder="Selecione o produto..." />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-900">
                      {products.map(product => (
                        <SelectItem key={product.id} value={product.id}>
                          {product.name} (Estoque: {product.stock})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Tipo</Label>
                  <Select value={movement.type} onValueChange={(value: "entrada" | "saida") => setMovement({...movement, type: value})}>
                    <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-900">
                      <SelectItem value="entrada">Entrada</SelectItem>
                      <SelectItem value="saida">Saída</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Quantidade</Label>
                  <Input
                    type="number"
                    className="bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                    value={movement.quantity}
                    onChange={(e) => setMovement({...movement, quantity: parseInt(e.target.value)})}
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Motivo</Label>
                  <Input
                    className="bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
                    value={movement.reason}
                    onChange={(e) => setMovement({...movement, reason: e.target.value})}
                    placeholder="Motivo da movimentação..."
                  />
                </div>
              </div>
              <Button onClick={handleMovement} className="w-full bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700">
                Registrar Movimentação
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Card da Lista de Produtos */}
      <Card className="bg-white/10 dark:bg-gray-900/70 backdrop-blur-[3px] border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader className="pb-2">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
            <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              Lista de Produtos
            </CardTitle>
            <Input
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-gray-900 dark:border-gray-700"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg">
            <Table>
              <TableHeader>
                <TableRow className="bg-blue-900/60">
                  <TableHead className="text-slate-50">Nome</TableHead>
                  <TableHead className="text-slate-50">Categoria</TableHead>
                  <TableHead className="text-slate-50">Código</TableHead>
                  <TableHead className="text-slate-50">Estoque</TableHead>
                  <TableHead className="text-slate-50">Status</TableHead>
                  <TableHead className="text-slate-50">Preço</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id} className="hover:bg-blue-100/10 dark:hover:bg-blue-900/20 transition-colors">
                    <TableCell className="font-medium text-slate-100 dark:text-slate-200">{product.name}</TableCell>
                    <TableCell className="text-slate-100/80 dark:text-slate-300">{product.category}</TableCell>
                    <TableCell className="font-mono text-blue-300/90 text-sm dark:text-blue-200">{product.barcode}</TableCell>
                    <TableCell className="text-emerald-400 font-semibold">{product.stock}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={product.stock <= product.minStock ? "destructive" : "default"}
                        className={product.stock <= product.minStock ? "bg-red-600 text-white" : "bg-green-600 text-white"}
                      >
                        {product.stock <= product.minStock ? "Baixo" : "OK"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-100 dark:text-slate-200">R$ {product.price.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductManagement;

