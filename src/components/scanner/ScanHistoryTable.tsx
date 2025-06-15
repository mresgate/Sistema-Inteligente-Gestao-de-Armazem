
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, ArrowDown, Box, Package } from "lucide-react";

export interface ScannedItem {
  id: string;
  barcode: string;
  productName: string;
  action: "entrada" | "saida" | "consulta";
  quantity: number;
  location: string;
  timestamp: string;
  operator: string;
}

interface ScanHistoryTableProps {
  recentScans: ScannedItem[];
}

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

const ScanHistoryTable: React.FC<ScanHistoryTableProps> = ({ recentScans }) => {
  return (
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
  );
};

export default ScanHistoryTable;
