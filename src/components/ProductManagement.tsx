import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, ArrowUp } from "lucide-react";
import ProductFormDialog from "./product/ProductFormDialog";
import ProductMovementDialog from "./product/ProductMovementDialog";
import PaginatedProductTable from "./product/PaginatedProductTable";
import ProductFilters from "./product/ProductFilters";
import RestockSuggestions from "./product/RestockSuggestions";
import ProductDetailsModal from "./product/ProductDetailsModal";
import { useProductManagement } from "@/hooks/useProductManagement";
import { useLanguage } from "@/contexts/LanguageContext";

const ProductManagement = () => {
  const { t } = useLanguage();
  const {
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
  } = useProductManagement();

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
