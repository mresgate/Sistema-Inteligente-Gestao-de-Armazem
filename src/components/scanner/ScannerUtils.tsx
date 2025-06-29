import { ArrowUp, ArrowDown, Package, Box } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";

interface ScannerUtilsProps {
  action: string;
}

export const getActionIcon = (action: string) => {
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

export const getActionBadge = (action: string) => {
  const { t } = useLanguage();
  
  switch (action) {
    case "entrada":
      return <Badge className="bg-green-500">{t('entry')}</Badge>;
    case "saida":
      return <Badge className="bg-red-500">{t('exit')}</Badge>;
    case "consulta":
      return <Badge className="bg-blue-500">{t('consultation')}</Badge>;
    default:
      return <Badge variant="outline">-</Badge>;
  }
}; 