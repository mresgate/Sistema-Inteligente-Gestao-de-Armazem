import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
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

export const useProductManagement = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: t('product_screws_m6_20mm'),
      category: t('ferragens'),
      barcode: "1234567890123",
      stock: 500,
      minStock: 100,
      price: 0.15,
      supplier: t('supplier_ferragens_silva'),
      location: "A-1-01"
    },
    {
      id: "2",
      name: t('product_phillips_screwdriver_2'),
      category: t('ferramentas'),
      barcode: "2345678901234",
      stock: 25,
      minStock: 10,
      price: 12.50,
      supplier: t('supplier_toolmax'),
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

  const categories = [t('ferragens'), t('ferramentas'), t('materials'), t('electronics'), t('seguranca')];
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
      description: `${t('product')} ${product.name} ${t('created_success')}`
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

  return {
    // State
    products,
    newProduct,
    setNewProduct,
    movement,
    setMovement,
    searchTerm,
    setSearchTerm,
    formDialogOpen,
    setFormDialogOpen,
    movementDialogOpen,
    setMovementDialogOpen,
    selectedProduct,
    productDetailsOpen,
    setProductDetailsOpen,
    filters,
    setFilters,
    
    // Data
    categories,
    suppliers,
    filteredProducts,
    
    // Handlers
    addProduct,
    handleMovement,
    clearFilters,
    handleProductClick,
  };
}; 