
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, FileText, Building2, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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

  const generateFiscalReport = async (reportType: string) => {
    setIsGenerating(true);
    
    try {
      // Simular geração do relatório
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const report = reportTypes.find(r => r.id === reportType);
      const fileName = `${report?.name.replace(/\s+/g, '_')}_${selectedYear}.xml`;
      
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

      // Criar arquivo XML simulado
      const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<DeclaracaoFiscal>
  <Cabecalho>
    <Ano>${fiscalData.year}</Ano>
    <TipoDeclaracao>${reportType}</TipoDeclaracao>
    <DataGeracao>${fiscalData.generatedDate}</DataGeracao>
  </Cabecalho>
  <Empresa>
    <Nome>${fiscalData.companyName}</Nome>
    <NIF>${fiscalData.nif}</NIF>
  </Empresa>
  <DadosFinanceiros>
    <Proveitos>${fiscalData.data.totalRevenue}</Proveitos>
    <Custos>${fiscalData.data.totalExpenses}</Custos>
    <ResultadoLiquido>${fiscalData.data.taxableIncome}</ResultadoLiquido>
    <Ativo>${fiscalData.data.assets}</Ativo>
    <Passivo>${fiscalData.data.liabilities}</Passivo>
    <CapitalProprio>${fiscalData.data.equity}</CapitalProprio>
  </DadosFinanceiros>
</DeclaracaoFiscal>`;

      // Criar e baixar o arquivo
      const blob = new Blob([xmlContent], { type: 'application/xml' });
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
        description: `${report?.name} para ${selectedYear} foi exportado com sucesso`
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
          <p className="text-slate-600 dark:text-slate-400">Exporte declarações para as Finanças</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {years.map(year => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report) => (
          <Card key={report.id} className="bg-white/80 backdrop-blur-sm border-slate-200 dark:bg-gray-800/80 dark:border-gray-700">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <CardTitle className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                    {report.name}
                  </CardTitle>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {report.description}
                  </p>
                </div>
                {report.required && (
                  <Badge variant="destructive" className="text-xs">
                    Obrigatório
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                <Clock className="h-4 w-4" />
                <span>Prazo: {report.deadline}</span>
              </div>
              
              <div className="space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-500">
                  Ano fiscal: {selectedYear}
                </p>
                
                <Button 
                  onClick={() => generateFiscalReport(report.id)}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600"
                >
                  {isGenerating ? (
                    <>
                      <Clock className="mr-2 h-4 w-4 animate-spin" />
                      Gerando...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Exportar XML
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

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
    </div>
  );
};

export default FiscalReports;
