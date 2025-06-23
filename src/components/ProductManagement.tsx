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
import ProductFormDialog from "./product/ProductFormDialog";
import ProductMovementDialog from "./product/ProductMovementDialog";
import PaginatedProductTable from "./product/PaginatedProductTable";
import ProductFilters from "./product/ProductFilters";
import RestockSuggestions from "./product/RestockSuggestions";
import ProductDetailsModal from "./product/ProductDetailsModal";
import { useLanguage } from "@/contexts/LanguageContext";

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

interface FilterState {
  category: string;
  supplier: string;
  stockStatus: string;
  movementDateFrom: Date | undefined;
  movementDateTo: Date | undefined;
  priceMin: string;
  priceMax: string;
}

const ProductManagement = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Parafusos M6 x 20mm",
      category: t('ferragens'),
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
      category: t('ferramentas'),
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
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [movementDialogOpen, setMovementDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productDetailsOpen, setProductDetailsOpen] = useState(false);

  // Estados dos filtros
  const [filters, setFilters] = useState<FilterState>({
    category: "",
    supplier: "",
    stockStatus: "",
    movementDateFrom: undefined,
    movementDateTo: undefined,
    priceMin: "",
    priceMax: ""
  });

  const categories = [t('ferragens'), t('ferramentas'), t('materials'), t('electronics'), "Segurança"];
  const suppliers = Array.from(new Set(products.map(p => p.supplier)));

  // Aplicar filtros
  const filteredProducts = products.filter(product => {
    // Filtro de busca
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.barcode.includes(searchTerm);
    
    // Filtro de categoria
    const matchesCategory = !filters.category || product.category === filters.category;
    
    // Filtro de fornecedor
    const matchesSupplier = !filters.supplier || product.supplier === filters.supplier;
    
    // Filtro de status de estoque
    const matchesStockStatus = !filters.stockStatus || 
      (filters.stockStatus === "low" && product.stock <= product.minStock) ||
      (filters.stockStatus === "ok" && product.stock > product.minStock) ||
      (filters.stockStatus === "zero" && product.stock === 0);
    
    // Filtro de preço
    const matchesPriceMin = !filters.priceMin || product.price >= parseFloat(filters.priceMin);
    const matchesPriceMax = !filters.priceMax || product.price <= parseFloat(filters.priceMax);

    return matchesSearch && matchesCategory && matchesSupplier && matchesStockStatus && matchesPriceMin && matchesPriceMax;
  });

  const addProduct = () => {
    if (!newProduct.name || !newProduct.category || !newProduct.barcode) {
      toast({
        title: t('error'),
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
      title: t('success'),
      description: "Produto adicionado com sucesso!"
    });
  };

  const handleMovement = () => {
    if (!movement.productId || !movement.quantity) {
      toast({
        title: t('error'),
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
            title: t('error'),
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
      title: t('success'),
      description: `${movement.type === "entrada" ? "Entrada" : "Saída"} registrada com sucesso!`
    });
  };

  const clearFilters = () => {
    setFilters({
      category: "",
      supplier: "",
      stockStatus: "",
      movementDateFrom: undefined,
      movementDateTo: undefined,
      priceMin: "",
      priceMax: ""
    });
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setProductDetailsOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            {t('product_management')}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">{t('register_move_monitor_products')}</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => setFormDialogOpen(true)} className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 shadow text-white font-semibold">
            <Package className="mr-2 h-4 w-4" />
            {t('new_product')}
          </Button>
          <Button onClick={() => setMovementDialogOpen(true)} variant="outline" className="border-blue-400 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/40 font-semibold">
            <ArrowUp className="mr-2 h-4 w-4" />
            {t('movement')}
          </Button>
        </div>
      </div>
      
      <ProductFormDialog
        open={formDialogOpen}
        setOpen={setFormDialogOpen}
        categories={categories}
        newProduct={newProduct}
        setNewProduct={setNewProduct}
        addProduct={addProduct}
      />

      <ProductMovementDialog
        open={movementDialogOpen}
        setOpen={setMovementDialogOpen}
        products={products}
        movement={movement}
        setMovement={setMovement}
        handleMovement={handleMovement}
      />

      {/* Filtros Avançados */}
      <ProductFilters
        categories={categories}
        suppliers={suppliers}
        filters={filters}
        onFiltersChange={setFilters}
        onClearFilters={clearFilters}
      />

      {/* Sugestões de Reabastecimento */}
      <RestockSuggestions products={products} />

      <PaginatedProductTable 
        products={products}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filteredProducts={filteredProducts}
        itemsPerPage={10}
        onProductClick={handleProductClick}
      />

      {/* Modal de Detalhes do Produto */}
      <ProductDetailsModal
        product={selectedProduct}
        open={productDetailsOpen}
        onOpenChange={setProductDetailsOpen}
      />
    </div>
  );
};

export default ProductManagement;
