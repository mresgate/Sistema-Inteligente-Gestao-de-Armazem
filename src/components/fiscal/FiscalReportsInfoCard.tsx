import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function FiscalReportsInfoCard() {
  const { t } = useLanguage();
  return (
    <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 dark:from-amber-900/20 dark:to-orange-900/20 dark:border-amber-700">
      <CardHeader>
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <CardTitle className="text-amber-800 dark:text-amber-200">{t('important_info')}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-amber-700 dark:text-amber-300">
        <div className="space-y-2">
          <p>• {t('fiscal_info_xml')}</p>
          <p>• {t('fiscal_info_check_data')}</p>
          <p>• {t('fiscal_info_save_copy')}</p>
          <p>• {t('fiscal_info_consult_accountant')}</p>
        </div>
      </CardContent>
    </Card>
  );
}
