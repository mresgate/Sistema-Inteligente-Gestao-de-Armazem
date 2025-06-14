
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Gestão de Produtos</h2>
        <div className="flex gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600">
                <Package className="mr-2 h-4 w-4" />
                Novo Produto
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Adicionar Novo Produto</DialogTitle>
                <DialogDescription>
                  Cadastre um novo produto no sistema
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">Nome</Label>
                  <Input
                    id="name"
                    className="col-span-3"
                    value={newProduct.name || ""}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="category" className="text-right">Categoria</Label>
                  <Select value={newProduct.category} onValueChange={(value) => setNewProduct({...newProduct, category: value})}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Selecione..." />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="barcode" className="text-right">Código</Label>
                  <Input
                    id="barcode"
                    className="col-span-3"
                    value={newProduct.barcode || ""}
                    onChange={(e) => setNewProduct({...newProduct, barcode: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="minStock" className="text-right">Est. Mín.</Label>
                  <Input
                    id="minStock"
                    type="number"
                    className="col-span-3"
                    value={newProduct.minStock || ""}
                    onChange={(e) => setNewProduct({...newProduct, minStock: parseInt(e.target.value)})}
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="price" className="text-right">Preço</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    className="col-span-3"
                    value={newProduct.price || ""}
                    onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
              <Button onClick={addProduct} className="w-full bg-gradient-to-r from-blue-500 to-green-500">
                Adicionar Produto
              </Button>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="border-blue-300 text-blue-600 hover:bg-blue-50">
                <ArrowUp className="mr-2 h-4 w-4" />
                Movimentação
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Registrar Movimentação</DialogTitle>
                <DialogDescription>
                  Entrada ou saída de produtos
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div>
                  <Label>Produto</Label>
                  <Select value={movement.productId} onValueChange={(value) => setMovement({...movement, productId: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o produto..." />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map(product => (
                        <SelectItem key={product.id} value={product.id}>
                          {product.name} (Estoque: {product.stock})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Tipo</Label>
                  <Select value={movement.type} onValueChange={(value: "entrada" | "saida") => setMovement({...movement, type: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entrada">Entrada</SelectItem>
                      <SelectItem value="saida">Saída</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Quantidade</Label>
                  <Input
                    type="number"
                    value={movement.quantity}
                    onChange={(e) => setMovement({...movement, quantity: parseInt(e.target.value)})}
                  />
                </div>
                <div>
                  <Label>Motivo</Label>
                  <Input
                    value={movement.reason}
                    onChange={(e) => setMovement({...movement, reason: e.target.value})}
                    placeholder="Motivo da movimentação..."
                  />
                </div>
              </div>
              <Button onClick={handleMovement} className="w-full bg-gradient-to-r from-blue-500 to-green-500">
                Registrar Movimentação
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card className="bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Lista de Produtos</CardTitle>
            <Input
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Código</TableHead>
                <TableHead>Estoque</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Preço</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id} className="hover:bg-slate-50">
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell className="font-mono text-sm">{product.barcode}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={product.stock <= product.minStock ? "destructive" : "default"}
                      className={product.stock <= product.minStock ? "" : "bg-green-500"}
                    >
                      {product.stock <= product.minStock ? "Baixo" : "OK"}
                    </Badge>
                  </TableCell>
                  <TableCell>R$ {product.price.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductManagement;
