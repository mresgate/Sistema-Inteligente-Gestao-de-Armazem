import FiscalYearSelect from "./fiscal/FiscalYearSelect";
import FiscalReportTypeCard from "./fiscal/FiscalReportTypeCard";
import FiscalReportsInfoCard from "./fiscal/FiscalReportsInfoCard";
import { useFiscalReports } from "@/hooks/useFiscalReports";
import { useLanguage } from "@/contexts/LanguageContext";

const FiscalReports = () => {
  const { t } = useLanguage();
  const {
    // State
    selectedYear,
    setSelectedYear,
    isGenerating,
    
    // Data
    years,
    reportTypes,
    
    // Handlers
    generateFiscalReport,
  } = useFiscalReports();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">{t('fiscal_reports_title')}</h2>
          <p className="text-slate-600 dark:text-slate-400">{t('fiscal_reports_desc')}</p>
        </div>

        <div className="flex items-center space-x-3">
          <FiscalYearSelect years={years} selectedYear={selectedYear} onYearChange={setSelectedYear} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report) => (
          <FiscalReportTypeCard
            key={report.id}
            report={report}
            selectedYear={selectedYear}
            isGenerating={isGenerating}
            generateFiscalReport={generateFiscalReport}
          />
        ))}
      </div>

      <FiscalReportsInfoCard />
    </div>
  );
};

export default FiscalReports;
