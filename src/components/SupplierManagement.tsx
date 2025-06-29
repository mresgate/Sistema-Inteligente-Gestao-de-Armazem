import SupplierFormDialog from "./supplier/SupplierFormDialog";
import SupplierSummaryCards from "./supplier/SupplierSummaryCards";
import SupplierTable from "./supplier/SupplierTable";
import SupplierDetailsModal from "./supplier/SupplierDetailsModal";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useSupplierManagement } from "@/hooks/useSupplierManagement";
import { useLanguage } from "@/contexts/LanguageContext";

const SupplierManagement = () => {
  const { t } = useLanguage();
  const {
    // State
    newSupplier,
    setNewSupplier,
    searchTerm,
    setSearchTerm,
    selectedSupplier,
    supplierDetailsOpen,
    setSupplierDetailsOpen,
    
    // Data
    categories,
    filteredSuppliers,
    summaryStats,
    
    // Handlers
    addSupplier,
    toggleSupplierStatus,
    handleSupplierClick,
  } = useSupplierManagement();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            {t('supplier_management')}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            {t('supplier_management_desc')}
          </p>
        </div>
        <SupplierFormDialog
          newSupplier={newSupplier}
          setNewSupplier={setNewSupplier}
          categories={categories}
          addSupplier={addSupplier}
        />
      </div>
      
      <SupplierSummaryCards summaryStats={summaryStats} />
      
      <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              {t('supplier_list')}
            </CardTitle>
            <Input
              placeholder={t('search_suppliers')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm bg-background border border-border text-foreground placeholder:text-muted-foreground dark:bg-blue-950/80 dark:border-blue-900"
            />
          </div>
        </CardHeader>
        <CardContent>
          <SupplierTable
            filteredSuppliers={filteredSuppliers}
            toggleSupplierStatus={toggleSupplierStatus}
            onSupplierClick={handleSupplierClick}
            translateCategory={t}
          />
        </CardContent>
      </Card>

      {/* Modal de Detalhes do Fornecedor */}
      <SupplierDetailsModal
        supplier={selectedSupplier}
        open={supplierDetailsOpen}
        onOpenChange={setSupplierDetailsOpen}
      />
    </div>
  );
};

export default SupplierManagement;
