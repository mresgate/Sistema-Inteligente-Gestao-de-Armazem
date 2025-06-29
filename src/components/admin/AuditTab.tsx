import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface AuditTabProps {
  logs: { id: string; user: string; action: string; timestamp: string }[] | undefined;
  isLoading: boolean;
}

// Função para exportar PDF usando jsPDF
function exportLogsToPDF(logs: { id: string; user: string; action: string; timestamp: string }[]) {
  // @ts-ignore
  import('jspdf').then(jsPDFModule => {
    const jsPDF = jsPDFModule.default;
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text('Logs de Auditoria', 10, 10);
    doc.setFontSize(10);
    let y = 20;
    doc.text('Usuário', 10, y);
    doc.text('Ação', 60, y);
    doc.text('Data/Hora', 140, y);
    y += 6;
    logs.forEach(log => {
      doc.text(log.user, 10, y);
      doc.text(log.action, 60, y);
      doc.text(new Date(log.timestamp).toLocaleString('pt-BR'), 140, y);
      y += 6;
      if (y > 280) {
        doc.addPage();
        y = 10;
      }
    });
    doc.save(`logs_auditoria_${Date.now()}.pdf`);
  });
}

// Função para exportar CSV (compatível com Excel)
function exportLogsToCSV(logs: { id: string; user: string; action: string; timestamp: string }[]) {
  // Adicionar BOM para UTF-8 para compatibilidade com Excel
  const BOM = '\uFEFF';
  
  // Cabeçalhos do CSV
  const headers = ['ID', 'Usuário', 'Ação', 'Data', 'Hora', 'Data Completa'];
  
  // Converter logs para linhas CSV
  const csvRows = logs.map(log => {
    const date = new Date(log.timestamp);
    const dateStr = date.toLocaleDateString('pt-BR');
    const timeStr = date.toLocaleTimeString('pt-BR');
    const fullDateTime = date.toLocaleString('pt-BR');
    
    return [
      log.id,
      `"${log.user}"`, // Aspas para evitar problemas com vírgulas no nome
      `"${log.action}"`, // Aspas para evitar problemas com vírgulas na ação
      dateStr,
      timeStr,
      fullDateTime
    ];
  });
  
  // Adicionar linha de informações no topo
  const infoRow = [`Relatório de Logs de Auditoria - Gerado em ${new Date().toLocaleString('pt-BR')}`];
  const emptyRow = [''];
  const totalLogsRow = [`Total de registros: ${logs.length}`];
  
  // Combinar todas as linhas
  const csvContent = BOM + 
    infoRow.join(',') + '\n' +
    emptyRow.join(',') + '\n' +
    totalLogsRow.join(',') + '\n' +
    emptyRow.join(',') + '\n' +
    headers.join(',') + '\n' + 
    csvRows.map(row => row.join(',')).join('\n');
  
  // Criar e baixar o arquivo
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `logs_auditoria_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const AuditTab = ({ logs, isLoading }: AuditTabProps) => {
  const [exportMenuOpen, setExportMenuOpen] = useState(false)

  const handleExport = (type: 'pdf' | 'csv') => {
    setExportMenuOpen(false)
    if (!logs || logs.length === 0) return
    if (type === 'pdf') exportLogsToPDF(logs)
    if (type === 'csv') exportLogsToCSV(logs)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between relative">
          <CardTitle>Logs de Auditoria</CardTitle>
          <div>
            <Button variant="outline" size="sm" onClick={() => setExportMenuOpen(v => !v)}>
              Exportar
            </Button>
            {exportMenuOpen && (
              <div className="absolute right-0 mt-2 bg-background border rounded shadow-lg z-50">
                <button className="block w-full px-4 py-2 text-left hover:bg-muted" onClick={() => handleExport('pdf')}>Exportar PDF</button>
                <button className="block w-full px-4 py-2 text-left hover:bg-muted" onClick={() => handleExport('csv')}>Exportar Excel (CSV)</button>
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="p-8 text-center text-muted-foreground">Carregando logs...</div>
        ) : (
          <div className="space-y-2">
            {logs && logs.length > 0 ? (
              logs.map(log => (
                <div key={log.id} className="border-b py-2">
                  <div><b>Usuário:</b> {log.user}</div>
                  <div><b>Ação:</b> {log.action}</div>
                  <div><b>Data:</b> {new Date(log.timestamp).toLocaleString('pt-BR')}</div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-muted-foreground">Nenhum log encontrado.</div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default AuditTab; 