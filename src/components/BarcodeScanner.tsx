
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, ArrowUp, ArrowDown, Box } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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

  const handleBarcodeScan = () => {
    if (!scannedCode.trim()) {
      toast({
        title: "Erro",
        description: "Digite ou escaneie um código de barras",
        variant: "destructive"
      });
      return;
    }

    const product = productDatabase[scannedCode as keyof typeof productDatabase];
    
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
      barcode: scannedCode,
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

    // Limpar formulário
    setScannedCode("");
    setQuantity(1);
    setSelectedLocation("");
  };

  const simulateBarcodeScan = (barcode: string) => {
    setScannedCode(barcode);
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Scanner de Código de Barras</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scanner Interface */}
        <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Package className="mr-2 h-5 w-5 text-blue-600" />
              Interface de Scanner
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Código de Barras</Label>
              <div className="flex gap-2">
                <Input
                  value={scannedCode}
                  onChange={(e) => setScannedCode(e.target.value)}
                  placeholder="Digite ou escaneie o código..."
                  className="font-mono"
                />
                <Button 
                  onClick={handleBarcodeScan}
                  className="bg-gradient-to-r from-blue-500 to-green-500"
                >
                  Processar
                </Button>
              </div>
            </div>

            <div>
              <Label>Ação</Label>
              <Select value={selectedAction} onValueChange={(value: "entrada" | "saida" | "consulta") => setSelectedAction(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="consulta">Consultar Produto</SelectItem>
                  <SelectItem value="entrada">Entrada de Estoque</SelectItem>
                  <SelectItem value="saida">Saída de Estoque</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {selectedAction !== "consulta" && (
              <>
                <div>
                  <Label>Quantidade</Label>
                  <Input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  />
                </div>

                <div>
                  <Label>Localização (opcional)</Label>
                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecionar localização..." />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map(location => (
                        <SelectItem key={location} value={location}>{location}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {/* Demo Buttons */}
            <div className="pt-4 border-t">
              <Label className="text-sm text-slate-600">Códigos de Demonstração:</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {Object.keys(productDatabase).map(barcode => (
                  <Button
                    key={barcode}
                    variant="outline"
                    size="sm"
                    onClick={() => simulateBarcodeScan(barcode)}
                    className="font-mono text-xs"
                  >
                    {barcode}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Product Info Display */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Informações do Produto</CardTitle>
          </CardHeader>
          <CardContent>
            {scannedCode && productDatabase[scannedCode as keyof typeof productDatabase] ? (
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg">
                  <h3 className="text-lg font-bold">
                    {productDatabase[scannedCode as keyof typeof productDatabase].name}
                  </h3>
                  <p className="text-sm opacity-90">Código: {scannedCode}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-800">Estoque Atual</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {productDatabase[scannedCode as keyof typeof productDatabase].stock}
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-sm font-medium text-green-800">Localização</p>
                    <p className="text-2xl font-bold text-green-600 font-mono">
                      {productDatabase[scannedCode as keyof typeof productDatabase].location}
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm font-medium text-slate-800">Categoria</p>
                  <Badge className="mt-1">
                    {productDatabase[scannedCode as keyof typeof productDatabase].category}
                  </Badge>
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
      <Card className="bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Histórico de Escaneamentos</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hora</TableHead>
                <TableHead>Código</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead>Ação</TableHead>
                <TableHead>Quantidade</TableHead>
                <TableHead>Localização</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentScans.map((scan) => (
                <TableRow key={scan.id} className="hover:bg-slate-50">
                  <TableCell className="text-sm">{scan.timestamp}</TableCell>
                  <TableCell className="font-mono text-sm">{scan.barcode}</TableCell>
                  <TableCell className="font-medium">{scan.productName}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getActionIcon(scan.action)}
                      {getActionBadge(scan.action)}
                    </div>
                  </TableCell>
                  <TableCell>{scan.quantity}</TableCell>
                  <TableCell className="font-mono">{scan.location}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default BarcodeScanner;
