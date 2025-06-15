
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScanBarcode } from "lucide-react";
import React from "react";

interface ScannerInputCardProps {
  scannedCode: string;
  setScannedCode: (v: string) => void;
  handleInputKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  triggerModalOrProcess: (barcode: string) => void;
  inputRef: React.RefObject<HTMLInputElement>;
  selectedAction: "entrada" | "saida" | "consulta";
  setSelectedAction: (a: "entrada" | "saida" | "consulta") => void;
  quantity: number;
  setQuantity: (q: number) => void;
  selectedLocation: string;
  setSelectedLocation: (v: string) => void;
  locations: string[];
  productDatabase: Record<string, any>;
  isCapacitor: boolean;
  BarcodeScannerPlugin: any;
  handleMobileBarcodeScan: () => void;
  simulateBarcodeScan: (barcode: string) => void;
}

const ScannerInputCard: React.FC<ScannerInputCardProps> = ({
  scannedCode,
  setScannedCode,
  handleInputKeyDown,
  triggerModalOrProcess,
  inputRef,
  selectedAction,
  setSelectedAction,
  quantity,
  setQuantity,
  selectedLocation,
  setSelectedLocation,
  locations,
  productDatabase,
  isCapacitor,
  BarcodeScannerPlugin,
  handleMobileBarcodeScan,
  simulateBarcodeScan
}) => {
  return (
    <div className="bg-white/10 dark:bg-gray-900/60 border-0 backdrop-blur-[3px] shadow-2xl ring-1 ring-blue-300/10 dark:ring-blue-400/10 rounded-lg p-4">
      <div className="mb-2 flex flex-col md:flex-row md:justify-between md:items-center gap-5">
        <div>
          <h2 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            Scanner de Código de Barras
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Gerencie entradas, saídas e consultas pelo código de barras
          </p>
        </div>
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
      <div className="mt-3">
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
          <div className="mt-2">
            <Label className="text-slate-700 dark:text-slate-300">Quantidade</Label>
            <Input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="bg-background border border-border text-foreground dark:bg-gray-900 dark:border-gray-700"
            />
          </div>
          <div className="mt-2">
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
      <div className="pt-4 border-t border-border mt-4">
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
    </div>
  );
};

export default ScannerInputCard;
