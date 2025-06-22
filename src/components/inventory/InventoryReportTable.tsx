
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import React from "react";

// Interface para item de inventário
export interface InventoryItem {
  id: string;
  productName: string;
  category: string;
  location: string;
  currentStock: number;
  countedStock: number;
  difference: number;
  lastCounted: string;
  status: "pending" | "completed" | "discrepancy";
}

export interface InventoryReportTableProps {
  items: InventoryItem[];
  getStatusBadge: (status: string) => React.ReactNode;
  onItemClick?: (item: InventoryItem) => void;
}

const InventoryReportTable: React.FC<InventoryReportTableProps> = ({ items, getStatusBadge, onItemClick }) => (
  <Table>
    <TableHeader>
      <TableRow className="bg-blue-900/60">
        <TableHead className="text-slate-50">Produto</TableHead>
        <TableHead className="text-slate-50">Categoria</TableHead>
        <TableHead className="text-slate-50">Localização</TableHead>
        <TableHead className="text-slate-50">Estoque Sistema</TableHead>
        <TableHead className="text-slate-50">Contagem Física</TableHead>
        <TableHead className="text-slate-50">Diferença</TableHead>
        <TableHead className="text-slate-50">Status</TableHead>
        <TableHead className="text-slate-50">Última Contagem</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {items.map((item) => (
        <TableRow 
          key={item.id} 
          className="hover:bg-blue-100/10 dark:hover:bg-blue-900/20 transition-colors cursor-pointer"
          onDoubleClick={() => onItemClick?.(item)}
          title="Clique duplo para ver detalhes"
        >
          <TableCell className="font-medium text-slate-100 dark:text-slate-200">{item.productName}</TableCell>
          <TableCell className="text-slate-100/80 dark:text-slate-300">{item.category}</TableCell>
          <TableCell className="font-mono text-blue-300/90 text-sm dark:text-blue-200">{item.location}</TableCell>
          <TableCell className="text-emerald-400 font-semibold">{item.currentStock}</TableCell>
          <TableCell className="text-slate-100 dark:text-slate-200">{item.countedStock}</TableCell>
          <TableCell>
            <span className={`font-medium ${
              item.difference > 0 ? 'text-green-400' : 
              item.difference < 0 ? 'text-red-400' : 
              'text-slate-100'
            }`}>
              {item.difference > 0 ? '+' : ''}{item.difference}
            </span>
          </TableCell>
          <TableCell>{getStatusBadge(item.status)}</TableCell>
          <TableCell className="text-slate-100/80 dark:text-slate-300">{item.lastCounted}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export default InventoryReportTable;
