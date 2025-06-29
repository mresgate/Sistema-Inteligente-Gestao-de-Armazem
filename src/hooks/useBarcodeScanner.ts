import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

interface ScannedItem {
  id: string;
  barcode: string;
  productName: string;
  action: "entrada" | "saida" | "consulta";
  quantity: number;
  location: string;
  timestamp: string;
  operator: string;
}

interface Product {
  name: string;
  stock: number;
  location: string;
  category: string;
}

interface ProductDatabase {
  [key: string]: Product;
}

// Fix: Cast window as any for Capacitor presence check
const isCapacitor = !!(window as any).Capacitor;

let BarcodeScannerPlugin: any = null;
if (isCapacitor) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    BarcodeScannerPlugin = require("@capacitor-mlkit/barcode-scanning").BarcodeScanning;
  } catch (err) {
    BarcodeScannerPlugin = null;
  }
}

export const useBarcodeScanner = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [scannedCode, setScannedCode] = useState("");
  const [selectedAction, setSelectedAction] = useState<"entrada" | "saida" | "consulta">("consulta");
  const [quantity, setQuantity] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [recentScans, setRecentScans] = useState<ScannedItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingScan, setPendingScan] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mock database of products
  const productDatabase: ProductDatabase = {
    "1234567890123": {
      name: t('product_screws_m6_20mm'),
      stock: 500,
      location: "A-1-01",
      category: t('ferragens')
    },
    "2345678901234": {
      name: t('product_phillips_screwdriver_2'), 
      stock: 25,
      location: "B-2-03",
      category: t('ferramentas')
    },
    "3456789012345": {
      name: t('product_bosch_drill'),
      stock: 5,
      location: "C-1-02",
      category: t('ferramentas')
    }
  };

  const locations = ["A-1-01", "A-1-02", "B-2-03", "B-2-04", "C-1-02", "C-1-05"];

  // Foco automático para inputs
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [modalOpen]);

  // Para leitores que enviam "Enter" ao final: processar ao detectar Enter
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && scannedCode.trim()) {
      triggerModalOrProcess(scannedCode);
    }
  };

  // Função para acionar o escaneamento pelo plugin
  const handleMobileBarcodeScan = async () => {
    if (!BarcodeScannerPlugin) {
      toast({
        title: t('error'),
        description: t('barcode_scanning_not_available'),
        variant: "destructive"
      });
      return;
    }
    try {
      const result = await BarcodeScannerPlugin.scanBarcode();
      if (result.barcodes && result.barcodes.length > 0) {
        const scannedBarcode = result.barcodes[0].rawValue;
        if (scannedBarcode) {
          triggerModalOrProcess(scannedBarcode);
          toast({
            title: t('barcode_scanned'),
            description: t('barcode_captured_successfully'),
          });
        }
      } else {
        toast({
          title: t('no_barcode_detected'),
          description: t('try_again'),
          variant: "destructive"
        });
      }
    } catch (err) {
      toast({
        title: t('scan_error'),
        description: t('camera_problem'),
        variant: "destructive"
      });
    }
  };

  // Lógica para confirmar antes de processar
  const triggerModalOrProcess = (barcode: string) => {
    setPendingScan(barcode);
    setModalOpen(true);
  };

  // Quando usuário confirma no modal: processa de fato
  const handleConfirmProcess = () => {
    if (!pendingScan) return;
    processBarcodeScan(pendingScan);
    setModalOpen(false);
    setPendingScan(null);
  };

  // Processamento
  const processBarcodeScan = (code: string) => {
    if (!code.trim()) {
      toast({
        title: t('error'),
        description: t('enter_or_scan_barcode'),
        variant: "destructive"
      });
      return;
    }

    const product = productDatabase[code];
    
    if (!product) {
      toast({
        title: t('product_not_found'),
        description: t('barcode_not_registered'),
        variant: "destructive"
      });
      return;
    }

    if (selectedAction === "saida" && quantity > product.stock) {
      toast({
        title: t('error'),
        description: t('quantity_greater_than_stock'),
        variant: "destructive"
      });
      return;
    }

    const newScan: ScannedItem = {
      id: Date.now().toString(),
      barcode: code,
      productName: product.name,
      action: selectedAction,
      quantity: selectedAction === "consulta" ? 1 : quantity,
      location: selectedLocation || product.location,
      timestamp: new Date().toLocaleString('pt-BR'),
      operator: t('user')
    };

    setRecentScans([newScan, ...recentScans]);
    
    // Simular atualização do estoque
    if (selectedAction === "entrada") {
      product.stock += quantity;
      toast({
        title: t('entry_registered'),
        description: `${quantity} unidades adicionadas ao estoque de ${product.name}`,
      });
    } else if (selectedAction === "saida") {
      product.stock -= quantity;
      toast({
        title: t('exit_registered'), 
        description: `${quantity} unidades removidas do estoque de ${product.name}`,
      });
    } else {
      toast({
        title: t('product_found'),
        description: `${product.name} - Estoque atual: ${product.stock} unidades`,
      });
    }

    // Limpar formulário e devolver foco ao input
    setScannedCode("");
    setQuantity(1);
    setSelectedLocation("");
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 200);
  };

  // Demo para botões de código
  const simulateBarcodeScan = (barcode: string) => {
    triggerModalOrProcess(barcode);
    toast({
      title: t('barcode_scanned'),
      description: `Código ${barcode} capturado com sucesso!`,
    });
  };

  // Helper para recuperar dados do produto do modal
  const modalProduct = pendingScan && productDatabase[pendingScan]
    ? {
        barcode: pendingScan,
        ...productDatabase[pendingScan]
      }
    : null;

  // Para Card de info do produto
  const scannedProduct = scannedCode && productDatabase[scannedCode]
    ? productDatabase[scannedCode]
    : null;

  return {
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
  };
}; 