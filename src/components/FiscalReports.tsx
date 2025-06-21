
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, FileText, Building2, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import FiscalYearSelect from "./fiscal/FiscalYearSelect";
import FiscalReportTypeCard from "./fiscal/FiscalReportTypeCard";
import FiscalReportsInfoCard from "./fiscal/FiscalReportsInfoCard";
import { ExportOptions } from "./fiscal/ExportOptionsDialog";

const FiscalReports = () => {
  const { toast } = useToast();
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [isGenerating, setIsGenerating] = useState(false);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  const reportTypes = [
    {
      id: "modelo22",
      name: "Modelo 22 - IRC",
      description: "Declaração de rendimentos de pessoas coletivas",
      deadline: "31 de Maio",
      required: true
    },
    {
      id: "anexoA",
      name: "Anexo A - Balanço",
      description: "Demonstrações financeiras anuais",
      deadline: "31 de Maio",
      required: true
    },
    {
      id: "anexoB",
      name: "Anexo B - Demonstração de Resultados",
      description: "Demonstração de resultados por naturezas",
      deadline: "31 de Maio",
      required: true
    },
    {
      id: "ies",
      name: "IES - Informação Empresarial Simplificada",
      description: "Declaração anual de informação contabilística e fiscal",
      deadline: "15 de Julho",
      required: true
    }
  ];

  const generateFiscalReport = async (reportType: string, options: ExportOptions) => {
    setIsGenerating(true);
    
    try {
      // Simular geração do relatório
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const report = reportTypes.find(r => r.id === reportType);
      const fileName = `${report?.name.replace(/\s+/g, '_')}_${selectedYear}.${options.format}`;
      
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
            .map(([key, value]) => `${key},${value}`)
            .join('\n');
          content = `Campo,Valor\n${csvData}`;
          mimeType = 'text/csv';
          break;
        
        case 'pdf':
          content = `Relatório Fiscal - ${report?.name}\n\n${Object.entries(filteredData)
            .map(([key, value]) => `${key}: ${value}`)
            .join('\n')}`;
          mimeType = 'text/plain';
          break;
        
        case 'xml':
        default:
          content = `<?xml version="1.0" encoding="UTF-8"?>
<DeclaracaoFiscal>
  <Cabecalho>
    <TipoDeclaracao>${reportType}</TipoDeclaracao>
  </Cabecalho>
  ${Object.entries(filteredData)
    .map(([key, value]) => `  <${key}>${value}</${key}>`)
    .join('\n')}
</DeclaracaoFiscal>`;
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
        title: "Relatório Gerado",
        description: `${report?.name} exportado em formato ${options.format.toUpperCase()} para ${selectedYear}`
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao gerar o relatório fiscal",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Relatórios Fiscais</h2>
          <p className="text-slate-600 dark:text-slate-400">Exporte declarações personalizadas para as Finanças</p>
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
