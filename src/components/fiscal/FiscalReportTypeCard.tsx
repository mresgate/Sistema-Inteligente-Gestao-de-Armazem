import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import ExportOptionsDialog, { ExportOptions } from "./ExportOptionsDialog";
import { useLanguage } from "@/contexts/LanguageContext";

interface FiscalReportType {
  id: string;
  name: string;
  description: string;
  deadline: string;
  required: boolean;
}

interface FiscalReportTypeCardProps {
  report: FiscalReportType;
  selectedYear: string;
  isGenerating: boolean;
  generateFiscalReport: (reportType: string, options: ExportOptions) => void;
}

export default function FiscalReportTypeCard({
  report,
  selectedYear,
  isGenerating,
  generateFiscalReport,
}: FiscalReportTypeCardProps) {
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const { t } = useLanguage();

  const handleExport = (options: ExportOptions) => {
    generateFiscalReport(report.id, options);
  };

  return (
    <>
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200 dark:bg-gray-800/80 dark:border-gray-700">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <CardTitle className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                {t(report.name)}
              </CardTitle>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t(report.description)}
              </p>
            </div>
            {report.required && (
              <Badge variant="destructive" className="text-xs">
                {t('required')}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
            <Clock className="h-4 w-4" />
            <span>{t('deadline')}: {report.deadline}</span>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-slate-500 dark:text-slate-500">
              {t('fiscal_year')}: {selectedYear}
            </p>

            <Button
              onClick={() => setExportDialogOpen(true)}
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600"
            >
              {isGenerating ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  {t('generating')}
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  {t('export_report')}
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <ExportOptionsDialog
        open={exportDialogOpen}
        onOpenChange={setExportDialogOpen}
        onExport={handleExport}
        reportName={t(report.name)}
      />
    </>
  );
}
