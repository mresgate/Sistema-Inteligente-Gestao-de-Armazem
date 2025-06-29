import { useBarcodeScanner } from "@/hooks/useBarcodeScanner";
import ScanConfirmModal from "./ScanConfirmModal";
import ScannerInputCard from "./scanner/ScannerInputCard";
import ProductInfoCard from "./scanner/ProductInfoCard";
import ScanHistoryTable from "./scanner/ScanHistoryTable";

const BarcodeScanner = () => {
  const {
    // State
    scannedCode,
    setScannedCode,
    selectedAction,
    setSelectedAction,
    quantity,
    setQuantity,
    selectedLocation,
    setSelectedLocation,
    recentScans,
    modalOpen,
    setModalOpen,
    pendingScan,
    setPendingScan,
    inputRef,
    
    // Data
    productDatabase,
    locations,
    modalProduct,
    scannedProduct,
    
    // Functions
    handleInputKeyDown,
    handleMobileBarcodeScan,
    triggerModalOrProcess,
    handleConfirmProcess,
    processBarcodeScan,
    simulateBarcodeScan,
    
    // Utils
    isCapacitor,
    BarcodeScannerPlugin,
  } = useBarcodeScanner();

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Input / Config Card */}
        <ScannerInputCard
          scannedCode={scannedCode}
          setScannedCode={setScannedCode}
          handleInputKeyDown={handleInputKeyDown}
          triggerModalOrProcess={triggerModalOrProcess}
          inputRef={inputRef}
          selectedAction={selectedAction}
          setSelectedAction={setSelectedAction}
          quantity={quantity}
          setQuantity={setQuantity}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          locations={locations}
          productDatabase={productDatabase}
          isCapacitor={isCapacitor}
          BarcodeScannerPlugin={BarcodeScannerPlugin}
          handleMobileBarcodeScan={handleMobileBarcodeScan}
          simulateBarcodeScan={simulateBarcodeScan}
        />

        <ProductInfoCard
          scannedCode={scannedCode}
          product={scannedProduct}
        />
      </div>

      {/* Histórico de Escaneamentos */}
      <ScanHistoryTable recentScans={recentScans} />

      {/* Modal de confirmação */}
      <ScanConfirmModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setPendingScan(null); }}
        onConfirm={handleConfirmProcess}
        product={modalProduct}
        action={selectedAction}
        quantity={quantity}
        location={selectedLocation}
      />
    </div>
  );
};

export default BarcodeScanner;
