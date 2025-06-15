
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function FiscalReportsInfoCard() {
  return (
    <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 dark:from-amber-900/20 dark:to-orange-900/20 dark:border-amber-700">
      <CardHeader>
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <CardTitle className="text-amber-800 dark:text-amber-200">Informações Importantes</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-amber-700 dark:text-amber-300">
        <div className="space-y-2">
          <p>• Os ficheiros são gerados em formato XML compatível com o Portal das Finanças</p>
          <p>• Verifique sempre os dados antes de submeter às Finanças</p>
          <p>• Guarde uma cópia dos relatórios enviados para os seus registos</p>
          <p>• Em caso de dúvidas, consulte o seu contabilista</p>
        </div>
      </CardContent>
    </Card>
  );
}
