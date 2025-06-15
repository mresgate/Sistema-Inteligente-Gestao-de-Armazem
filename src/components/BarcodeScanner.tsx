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

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            Scanner de Código de Barras
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Gerencie entradas, saídas e consulte produtos pelo código de barras
          </p>
        </div>
        {/* Só mostra o botão se for ambiente mobile/Capacitor */}
        {(isCapacitor && BarcodeScannerPlugin) && (
          <Button
            onClick={handleMobileBarcodeScan}
            className="bg-gradient-to-r from-green-700 to-blue-700 text-white shadow font-semibold flex items-center gap-2"
          >
            <ScanBarcode className="h-5 w-5" />
            Usar câmera para escanear
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Interface */}
        <Card className="bg-white/10 dark:bg-gray-900/60 border-0 backdrop-blur-[3px] shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
          <CardHeader>
            <CardTitle className="text-lg font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent flex items-center">
              <Package className="mr-2 h-5 w-5" />
              Interface de Scanner
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-slate-700 dark:text-slate-300">Código de Barras</Label>
              <div className="flex gap-2">
                <Input
                  ref={inputRef}
                  value={scannedCode}
                  onChange={(e) => setScannedCode(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Digite ou escaneie o código..."
                  className="font-mono bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700"
                  autoFocus
                />
                <Button 
                  onClick={() => scannedCode.trim() && triggerModalOrProcess(scannedCode)}
                  className="bg-gradient-to-r from-blue-700 to-green-600 text-white font-semibold shadow hover:from-blue-800 hover:to-green-700"
                >
                  Processar
                </Button>
              </div>
            </div>

            <div>
              <Label className="text-slate-700 dark:text-slate-300">Ação</Label>
              <Select value={selectedAction} onValueChange={(value: "entrada" | "saida" | "consulta") => setSelectedAction(value)}>
                <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-900">
                  <SelectItem value="consulta">Consultar Produto</SelectItem>
                  <SelectItem value="entrada">Entrada de Estoque</SelectItem>
                  <SelectItem value="saida">Saída de Estoque</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {selectedAction !== "consulta" && (
              <>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Quantidade</Label>
                  <Input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700"
                  />
                </div>
                <div>
                  <Label className="text-slate-700 dark:text-slate-300">Localização (opcional)</Label>
                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700">
                      <SelectValue placeholder="Selecionar localização..." />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-900">
                      {locations.map(location => (
                        <SelectItem key={location} value={location}>{location}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
            <div className="pt-4 border-t border-border">
              <Label className="text-sm text-slate-600 dark:text-slate-300">Códigos de Demonstração:</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {Object.keys(productDatabase).map(barcode => (
                  <Button
                    key={barcode}
                    variant="outline"
                    size="sm"
                    onClick={() => simulateBarcodeScan(barcode)}
                    className="font-mono text-xs border-blue-300 text-blue-600"
                  >
                    {barcode}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 dark:bg-gray-900/60 border-0 backdrop-blur-[3px] shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              Informações do Produto
            </CardTitle>
          </CardHeader>
          <CardContent>
            {scannedCode && productDatabase[scannedCode as keyof typeof productDatabase] ? (
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-blue-600 to-green-700 text-white rounded-lg">
                  <h3 className="text-lg font-bold">
                    {productDatabase[scannedCode as keyof typeof productDatabase].name}
                  </h3>
                  <p className="text-sm opacity-90">Código: {scannedCode}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-blue-950/80 rounded-lg">
                    <p className="text-sm font-medium text-blue-300">Estoque Atual</p>
                    <p className="text-2xl font-bold text-blue-200">
                      {productDatabase[scannedCode as keyof typeof productDatabase].stock}
                    </p>
                  </div>
                  <div className="p-3 bg-emerald-950/80 rounded-lg">
                    <p className="text-sm font-medium text-emerald-200">Localização</p>
                    <p className="text-2xl font-bold text-emerald-100 font-mono">
                      {productDatabase[scannedCode as keyof typeof productDatabase].location}
                    </p>
                  </div>
                </div>
                <div className="p-3 bg-slate-900/70 rounded-lg">
                  <p className="text-sm font-medium text-slate-200">Categoria</p>
                  <Badge className="mt-1 bg-blue-600">{productDatabase[scannedCode as keyof typeof productDatabase].category}</Badge>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500">
                <Package className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>Escaneie ou digite um código de barras para ver as informações do produto</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Scans */}
      <Card className="bg-white/10 dark:bg-gray-900/60 border-0 backdrop-blur-[3px] shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader>
          <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            Histórico de Escaneamentos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-900/60">
                <TableHead className="text-slate-50">Hora</TableHead>
                <TableHead className="text-slate-50">Código</TableHead>
                <TableHead className="text-slate-50">Produto</TableHead>
                <TableHead className="text-slate-50">Ação</TableHead>
                <TableHead className="text-slate-50">Quantidade</TableHead>
                <TableHead className="text-slate-50">Localização</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentScans.map((scan) => (
                <TableRow key={scan.id} className="hover:bg-blue-100/10 dark:hover:bg-blue-900/20 transition-colors">
                  <TableCell className="text-sm text-slate-100/80">{scan.timestamp}</TableCell>
                  <TableCell className="font-mono text-sm text-blue-200">{scan.barcode}</TableCell>
                  <TableCell className="font-medium text-slate-100/90">{scan.productName}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getActionIcon(scan.action)}
                      {getActionBadge(scan.action)}
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-100/80">{scan.quantity}</TableCell>
                  <TableCell className="font-mono text-slate-200">{scan.location}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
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
