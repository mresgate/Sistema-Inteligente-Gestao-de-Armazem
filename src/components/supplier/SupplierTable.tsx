import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";

interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  status: "active" | "inactive";
  lastDelivery: string;
  totalOrders: number;
}

interface SupplierTableProps {
  filteredSuppliers: Supplier[];
  toggleSupplierStatus: (id: string) => void;
  onSupplierClick?: (supplier: Supplier) => void;
  translateCategory: (key: string) => string;
}

const getStatusBadge = (status: string, t: any) => (
  <Badge className={status === "active" ? "bg-green-500" : "bg-gray-500"}>
    {status === "active" ? t('active') : t('inactive')}
  </Badge>
);

const SupplierTable = ({ filteredSuppliers, toggleSupplierStatus, onSupplierClick, translateCategory }: SupplierTableProps) => {
  const { t } = useLanguage();
  return (
    <Table>
      <TableHeader>
        <TableRow className="bg-blue-900/60">
          <TableHead className="text-slate-50">{t('name')}</TableHead>
          <TableHead className="text-slate-50">{t('contact')}</TableHead>
          <TableHead className="text-slate-50">{t('email')}</TableHead>
          <TableHead className="text-slate-50">{t('phone')}</TableHead>
          <TableHead className="text-slate-50">{t('category')}</TableHead>
          <TableHead className="text-slate-50">{t('status')}</TableHead>
          <TableHead className="text-slate-50">{t('orders')}</TableHead>
          <TableHead className="text-slate-50">{t('actions')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {filteredSuppliers.map((supplier) => (
          <TableRow 
            key={supplier.id} 
            className="hover:bg-blue-100/10 dark:hover:bg-blue-900/20 transition-colors cursor-pointer"
            onDoubleClick={() => onSupplierClick?.(supplier)}
          >
            <TableCell className="font-medium text-slate-100 dark:text-slate-200">{supplier.name}</TableCell>
            <TableCell className="text-slate-100/80 dark:text-slate-300">{supplier.contact}</TableCell>
            <TableCell className="text-slate-100/80 dark:text-slate-300">{supplier.email}</TableCell>
            <TableCell className="text-slate-100/80 dark:text-slate-300">{supplier.phone}</TableCell>
            <TableCell className="text-slate-100/80 dark:text-slate-300">{translateCategory(supplier.category)}</TableCell>
            <TableCell>{getStatusBadge(supplier.status, t)}</TableCell>
            <TableCell>{supplier.totalOrders}</TableCell>
            <TableCell>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toggleSupplierStatus(supplier.id)}
                className={supplier.status === "active" ? "border-red-300 text-red-600" : "border-green-300 text-green-600"}
              >
                {supplier.status === "active" ? t('deactivate') : t('activate')}
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default SupplierTable;
