# Kit de Portfólio - Stock Savvy Shelf Flow

## Título de Impacto
**Stock Savvy: A Revolução na Gestão de Armazéns Inteligente**

## Elevator Pitch
Sistema de gestão de inventário inteligente que combina escaneamento de código de barras, gestão visual de armazém e relatórios fiscais automáticos para transformar operações logísticas em processos eficientes e escaláveis. Plataforma completa multi-idioma com analytics em tempo real e suporte mobile para empresas que buscam modernizar sua cadeia de suprimentos.

## Stack Tecnológica

### Frontend Core
- **React 18** - Biblioteca principal para interface do usuário
- **TypeScript** - Tipagem estática para maior segurança e manutenibilidade
- **Vite** - Build tool ultra-rápido para desenvolvimento

### UI/UX Framework
- **Tailwind CSS** - Framework CSS utilitário para design responsivo
- **Shadcn/UI** - Biblioteca de componentes modernos e acessíveis
- **Radix UI** - Componentes primitivos acessíveis e customizáveis
- **Lucide React** - Ícones modernos e consistentes
- **Framer Motion** - Animações fluidas e transições elegantes
- **Recharts** - Gráficos interativos para analytics

### Estado & Dados
- **TanStack React Query** - Gerenciamento de estado server-side e cache
- **React Context** - Estado global da aplicação
- **React Router DOM** - Roteamento client-side

### Mobile & Scanner
- **Capacitor** - Framework para aplicações móveis híbridas
- **@capacitor-mlkit/barcode-scanning** - Escaneamento de código de barras via MLKit
- **React DnD** - Drag and drop para gestão visual de armazém

### Validação & Forms
- **React Hook Form** - Gerenciamento de formulários performático
- **Zod** - Validação de esquemas type-safe

### Utilitários
- **date-fns** - Manipulação de datas
- **jsPDF** - Geração de relatórios PDF
- **Sonner** - Notificações toast modernas

## Funcionalidades Chave

### 1. Scanner de Código de Barras Inteligente
Integração nativa com Capacitor para escaneamento móvel via câmera e suporte para leitores de código de barras físicos. Sistema de confirmação visual antes de processar operações, com histórico completo de todas as movimentações e suporte para múltiplas ações (entrada, saída, consulta).

### 2. Gestão Visual de Armazém Interativa
Canvas drag-and-drop para organizar prateleiras, pallets e zonas de carga com controles de zoom e navegação. Indicadores visuais baseados na ocupação de cada elemento e persistência automática do layout no localStorage. Interface intuitiva que permite visualizar e gerir a estrutura física do armazém em tempo real.

### 3. Relatórios Fiscais Automáticos
Geração de modelos oficiais portugueses (Modelo 22, Anexos A/B e IES) com exportação em múltiplos formatos (XLSX, CSV, PDF, XML). Sistema de colunas personalizáveis e prazos automáticos com lembretes de entrega. Processamento em lote para múltiplos relatórios simultâneos.

### 4. Dashboard Analytics em Tempo Real
Gráficos dinâmicos (linha, barras, pizza) para análise de tendências de movimentação, distribuição por setor e performance de fornecedores. Filtros avançados por período, setor, fornecedor e categoria com métricas de performance e indicadores de produtividade operacional.

## Código de Exemplo

Hook customizado `useBarcodeScanner` - demonstra arquitetura de lógica complexa com gestão de estado, integração com APIs externas e validação:

```typescript
export const useBarcodeScanner = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [scannedCode, setScannedCode] = useState("");
  const [selectedAction, setSelectedAction] = useState<"entrada" | "saida" | "consulta">("consulta");
  const [quantity, setQuantity] = useState(1);
  const [recentScans, setRecentScans] = useState<ScannedItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingScan, setPendingScan] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mobile barcode scanning integration
  const handleMobileBarcodeScan = async () => {
    if (!BarcodeScannerPlugin) {
      toast({
        title: t('error'),
        description: t('barcode_scanning_not_available'),
        variant: "destructive"
      });
      return;
    }
    try {
      const result = await BarcodeScannerPlugin.scanBarcode();
      if (result.barcodes && result.barcodes.length > 0) {
        const scannedBarcode = result.barcodes[0].rawValue;
        if (scannedBarcode) {
          triggerModalOrProcess(scannedBarcode);
          toast({
            title: t('barcode_scanned'),
            description: t('barcode_captured_successfully'),
          });
        }
      }
    } catch (err) {
      toast({
        title: t('scan_error'),
        description: t('camera_problem'),
        variant: "destructive"
      });
    }
  };

  // Core processing logic with validation
  const processBarcodeScan = (code: string) => {
    if (!code.trim()) {
      toast({
        title: t('error'),
        description: t('enter_or_scan_barcode'),
        variant: "destructive"
      });
      return;
    }

    const product = productDatabase[code];
    
    if (!product) {
      toast({
        title: t('product_not_found'),
        description: t('barcode_not_registered'),
        variant: "destructive"
      });
      return;
    }

    if (selectedAction === "saida" && quantity > product.stock) {
      toast({
        title: t('error'),
        description: t('quantity_greater_than_stock'),
        variant: "destructive"
      });
      return;
    }

    const newScan: ScannedItem = {
      id: Date.now().toString(),
      barcode: code,
      productName: product.name,
      action: selectedAction,
      quantity: selectedAction === "consulta" ? 1 : quantity,
      location: selectedLocation || product.location,
      timestamp: new Date().toLocaleString('pt-BR'),
      operator: t('user')
    };

    setRecentScans([newScan, ...recentScans]);
    
    // Update stock based on action
    if (selectedAction === "entrada") {
      product.stock += quantity;
      toast({
        title: t('entry_registered'),
        description: `${quantity} unidades adicionadas ao estoque de ${product.name}`,
      });
    } else if (selectedAction === "saida") {
      product.stock -= quantity;
      toast({
        title: t('exit_registered'), 
        description: `${quantity} unidades removidas do estoque de ${product.name}`,
      });
    }

    // Reset form and refocus input
    setScannedCode("");
    setQuantity(1);
    setSelectedLocation("");
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 200);
  };

  return {
    // State, data, functions, and utilities
    scannedCode,
    setScannedCode,
    selectedAction,
    setSelectedAction,
    quantity,
    setQuantity,
    recentScans,
    modalOpen,
    setModalOpen,
    productDatabase,
    locations,
    handleInputKeyDown,
    handleMobileBarcodeScan,
    processBarcodeScan,
    isCapacitor,
    BarcodeScannerPlugin,
  };
};
```

Este exemplo demonstra:
- **Separação de responsabilidades** com hooks customizados
- **Gestão de estado complexa** com múltiplas variáveis
- **Integração com APIs externas** (Capacitor MLKit)
- **Validação de dados** antes de processar
- **Feedback ao utilizador** com toasts
- **Internacionalização** com context de língua
- **TypeScript type-safe** com interfaces bem definidas
