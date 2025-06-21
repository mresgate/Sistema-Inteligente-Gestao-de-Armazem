
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Download, FileSpreadsheet, FileText, File } from "lucide-react";

interface ExportOptionsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onExport: (options: ExportOptions) => void;
  reportName: string;
}

export interface ExportOptions {
  format: 'xlsx' | 'csv' | 'pdf' | 'xml';
  columns: string[];
}

const availableColumns = [
  { id: 'companyName', label: 'Nome da Empresa' },
  { id: 'nif', label: 'NIF' },
  { id: 'year', label: 'Ano Fiscal' },
  { id: 'totalRevenue', label: 'Receitas Totais' },
  { id: 'totalExpenses', label: 'Despesas Totais' },
  { id: 'taxableIncome', label: 'Lucro Tributável' },
  { id: 'assets', label: 'Ativos' },
  { id: 'liabilities', label: 'Passivos' },
  { id: 'equity', label: 'Capital Próprio' },
  { id: 'generatedDate', label: 'Data de Geração' }
];

export default function ExportOptionsDialog({ 
  open, 
  onOpenChange, 
  onExport, 
  reportName 
}: ExportOptionsDialogProps) {
  const [selectedFormat, setSelectedFormat] = useState<'xlsx' | 'csv' | 'pdf' | 'xml'>('xlsx');
  const [selectedColumns, setSelectedColumns] = useState<string[]>(
    availableColumns.map(col => col.id)
  );

  const handleColumnToggle = (columnId: string) => {
    setSelectedColumns(prev => 
      prev.includes(columnId) 
        ? prev.filter(id => id !== columnId)
        : [...prev, columnId]
    );
  };

  const handleExport = () => {
    onExport({
      format: selectedFormat,
      columns: selectedColumns
    });
    onOpenChange(false);
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'xlsx': return <FileSpreadsheet className="h-4 w-4" />;
      case 'csv': return <FileText className="h-4 w-4" />;
      case 'pdf': return <File className="h-4 w-4" />;
      case 'xml': return <FileText className="h-4 w-4" />;
      default: return <Download className="h-4 w-4" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Opções de Exportação</DialogTitle>
          <DialogDescription>
            Personalize a exportação do relatório {reportName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-3">
            <Label className="text-sm font-medium">Formato de Exportação</Label>
            <Select value={selectedFormat} onValueChange={(value: any) => setSelectedFormat(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="xlsx">
                  <div className="flex items-center space-x-2">
                    <FileSpreadsheet className="h-4 w-4" />
                    <span>Excel (.xlsx)</span>
                  </div>
                </SelectItem>
                <SelectItem value="csv">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4" />
                    <span>CSV (.csv)</span>
                  </div>
                </SelectItem>
                <SelectItem value="pdf">
                  <div className="flex items-center space-x-2">
                    <File className="h-4 w-4" />
                    <span>PDF (.pdf)</span>
                  </div>
                </SelectItem>
                <SelectItem value="xml">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4" />
                    <span>XML (.xml)</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">Colunas a Incluir</Label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {availableColumns.map((column) => (
                <div key={column.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={column.id}
                    checked={selectedColumns.includes(column.id)}
                    onCheckedChange={() => handleColumnToggle(column.id)}
                  />
                  <Label htmlFor={column.id} className="text-sm">
                    {column.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button onClick={handleExport} disabled={selectedColumns.length === 0}>
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
