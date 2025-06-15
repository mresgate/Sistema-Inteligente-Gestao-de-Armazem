import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, ArrowUp, ArrowDown, Box, ScanBarcode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ScanConfirmModal from "./ScanConfirmModal";
import ScannerInputCard from "./scanner/ScannerInputCard";
import ProductInfoCard from "./scanner/ProductInfoCard";
import ScanHistoryTable from "./scanner/ScanHistoryTable";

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

const BarcodeScanner = () => {
  const { toast } = useToast();
  const [scannedCode, setScannedCode] = useState("");
  const [selectedAction, setSelectedAction] = useState<"entrada" | "saida" | "consulta">("consulta");
  const [quantity, setQuantity] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [recentScans, setRecentScans] = useState<ScannedItem[]>([
    {
      id: "1",
      barcode: "1234567890123",
      productName: "Parafusos M6 x 20mm",
      action: "consulta",
      quantity: 1,
      location: "A-1-01",
      timestamp: "2024-06-14 10:30:00",
      operator: "Usuário"
    },
    {
      id: "2",
      barcode: "2345678901234", 
      productName: "Chave Phillips #2",
      action: "saida",
      quantity: 2,
      location: "B-2-03",
      timestamp: "2024-06-14 10:25:00",
      operator: "Usuário"
    }
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingScan, setPendingScan] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mock database of products
  const productDatabase = {
    "1234567890123": {
      name: "Parafusos M6 x 20mm",
      stock: 500,
      location: "A-1-01",
      category: "Ferragens"
    },
    "2345678901234": {
      name: "Chave Phillips #2", 
      stock: 25,
      location: "B-2-03",
      category: "Ferramentas"
    },
    "3456789012345": {
      name: "Furadeira Bosch",
      stock: 5,
      location: "C-1-02",
      category: "Ferramentas"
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
        title: "Erro",
        description: "Leitura de código de barras não está disponível neste dispositivo.",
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
            title: "Código escaneado",
            description: `Código ${scannedBarcode} capturado com sucesso!`,
          });
        }
      } else {
        toast({
          title: "Nenhum código detectado",
          description: "Tente novamente.",
          variant: "destructive"
        });
      }
    } catch (err) {
      toast({
        title: "Erro no scan",
        description: "Houve um problema ao tentar usar a câmera.",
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
        title: "Erro",
        description: "Digite ou escaneie um código de barras",
        variant: "destructive"
      });
      return;
    }

    const product = productDatabase[code as keyof typeof productDatabase];
    
    if (!product) {
      toast({
        title: "Produto não encontrado",
        description: "Este código de barras não está cadastrado no sistema",
        variant: "destructive"
      });
      return;
    }

    if (selectedAction === "saida" && quantity > product.stock) {
      toast({
        title: "Erro",
        description: "Quantidade solicitada maior que o estoque disponível",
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
      operator: "Usuário"
    };

    setRecentScans([newScan, ...recentScans]);
    
    // Simular atualização do estoque
    if (selectedAction === "entrada") {
      product.stock += quantity;
      toast({
        title: "Entrada registrada",
        description: `${quantity} unidades adicionadas ao estoque de ${product.name}`,
      });
    } else if (selectedAction === "saida") {
      product.stock -= quantity;
      toast({
        title: "Saída registrada", 
        description: `${quantity} unidades removidas do estoque de ${product.name}`,
      });
    } else {
      toast({
        title: "Produto encontrado",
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
      title: "Código escaneado",
      description: `Código ${barcode} capturado com sucesso!`,
    });
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case "entrada":
        return <ArrowUp className="h-4 w-4 text-green-600" />;
      case "saida":
        return <ArrowDown className="h-4 w-4 text-red-600" />;
      case "consulta":
        return <Package className="h-4 w-4 text-blue-600" />;
      default:
        return <Box className="h-4 w-4 text-gray-600" />;
    }
  };

  const getActionBadge = (action: string) => {
    switch (action) {
      case "entrada":
        return <Badge className="bg-green-500">Entrada</Badge>;
      case "saida":
        return <Badge className="bg-red-500">Saída</Badge>;
      case "consulta":
        return <Badge className="bg-blue-500">Consulta</Badge>;
      default:
        return <Badge variant="outline">-</Badge>;
    }
  };

  // Helper para recuperar dados do produto do modal
  const modalProduct = pendingScan && productDatabase[pendingScan as keyof typeof productDatabase]
    ? {
        barcode: pendingScan,
        ...productDatabase[pendingScan as keyof typeof productDatabase]
      }
    : null;

  // Para Card de info do produto
  const scannedProduct = scannedCode && productDatabase[scannedCode as keyof typeof productDatabase]
    ? productDatabase[scannedCode as keyof typeof productDatabase]
    : null;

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
