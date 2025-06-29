import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { ExportOptions } from "@/components/fiscal/ExportOptionsDialog";

export const useFiscalReports = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [isGenerating, setIsGenerating] = useState(false);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  const reportTypes = [
    {
      id: "modelo22",
      name: "modelo22_name",
      description: "modelo22_desc",
      deadline: t('may_31'),
      required: true
    },
    {
      id: "anexoA",
      name: "anexoA_name",
      description: "anexoA_desc",
      deadline: t('may_31'),
      required: true
    },
    {
      id: "anexoB",
      name: "anexoB_name",
      description: "anexoB_desc",
      deadline: t('may_31'),
      required: true
    },
    {
      id: "ies",
      name: "ies_name",
      description: "ies_desc",
      deadline: t('july_15'),
      required: true
    }
  ];

  const generateFiscalReport = async (reportType: string, options: ExportOptions) => {
    setIsGenerating(true);
    
    try {
      // Simular geração do relatório
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const report = reportTypes.find(r => r.id === reportType);
      const fileName = `${t(report?.name || '').replace(/\s+/g, '_')}_${selectedYear}.${options.format}`;
      
      // Dados simulados para o relatório fiscal
      const fiscalData = {
        year: selectedYear,
        companyName: "TechCorp Solutions",
        nif: "123456789",
        reportType: reportType,
        generatedDate: new Date().toISOString(),
        data: {
          totalRevenue: 450000,
          totalExpenses: 320000,
          taxableIncome: 130000,
          assets: 800000,
          liabilities: 350000,
          equity: 450000
        }
      };

      // Filtrar dados baseado nas colunas selecionadas
      const filteredData: any = {};
      options.columns.forEach(column => {
        switch (column) {
          case 'companyName':
            filteredData.companyName = fiscalData.companyName;
            break;
          case 'nif':
            filteredData.nif = fiscalData.nif;
            break;
          case 'year':
            filteredData.year = fiscalData.year;
            break;
          case 'totalRevenue':
            filteredData.totalRevenue = fiscalData.data.totalRevenue;
            break;
          case 'totalExpenses':
            filteredData.totalExpenses = fiscalData.data.totalExpenses;
            break;
          case 'taxableIncome':
            filteredData.taxableIncome = fiscalData.data.taxableIncome;
            break;
          case 'assets':
            filteredData.assets = fiscalData.data.assets;
            break;
          case 'liabilities':
            filteredData.liabilities = fiscalData.data.liabilities;
            break;
          case 'equity':
            filteredData.equity = fiscalData.data.equity;
            break;
          case 'generatedDate':
            filteredData.generatedDate = fiscalData.generatedDate;
            break;
        }
      });

      let content = '';
      let mimeType = '';

      // Gerar conteúdo baseado no formato
      switch (options.format) {
        case 'xlsx':
        case 'csv':
          const csvData = Object.entries(filteredData)
            .map(([key, value]) => `${t(key)},${value}`)
            .join('\n');
          content = `${t('field')},${t('value')}\n${csvData}`;
          mimeType = 'text/csv';
          break;
        
        case 'pdf':
          content = `${t('fiscal_report')} - ${t(report?.name || '')}\n\n${Object.entries(filteredData)
            .map(([key, value]) => `${t(key)}: ${value}`)
            .join('\n')}`;
          mimeType = 'text/plain';
          break;
        
        case 'xml':
        default:
          content = `<?xml version="1.0" encoding="UTF-8"?>\n<DeclaracaoFiscal>\n  <Cabecalho>\n    <TipoDeclaracao>${t(reportType)}</TipoDeclaracao>\n  </Cabecalho>\n  ${Object.entries(filteredData)
            .map(([key, value]) => `  <${t(key)}>${value}</${t(key)}>`)
            .join('\n')}\n</DeclaracaoFiscal>`;
          mimeType = 'application/xml';
          break;
      }

      // Criar e baixar o arquivo
      const blob = new Blob([content], { type: mimeType });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast({
        title: t('report_generated'),
        description: `${t(report?.name || '')} ${t('exported_in_format')} ${options.format.toUpperCase()} ${t('for_year')} ${selectedYear}`
      });
    } catch (error) {
      toast({
        title: t('error'),
        description: t('error_generating_fiscal_report'),
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    // State
    selectedYear,
    setSelectedYear,
    isGenerating,
    
    // Data
    years,
    reportTypes,
    
    // Handlers
    generateFiscalReport,
  };
}; 