# Sistema de Gráficos Refatorado

O sistema de gráficos foi refatorado para melhor organização e manutenibilidade, dividindo o arquivo original `chart.tsx` (364 linhas) em 3 arquivos menores:

## Estrutura dos Arquivos

### 1. `chart-types.ts` (~50 linhas)
- **Tipos TypeScript**: `ChartConfig`, `ChartContextProps`
- **Constantes**: `THEMES`
- **Funções utilitárias**: `getPayloadConfigFromPayload`

### 2. `chart-context.tsx` (~15 linhas)
- **Contexto React**: `ChartContext`
- **Hook personalizado**: `useChart`

### 3. `chart-components.tsx` (~300 linhas)
- **Componentes principais**:
  - `ChartContainer`
  - `ChartStyle`
  - `ChartTooltip` / `ChartTooltipContent`
  - `ChartLegend` / `ChartLegendContent`

### 4. `chart.tsx` (~5 linhas)
- **Arquivo de re-exportação** para manter compatibilidade
- Exporta todos os tipos, hooks e componentes dos outros arquivos

## Benefícios da Refatoração

1. **Melhor organização**: Cada arquivo tem uma responsabilidade específica
2. **Manutenibilidade**: Mais fácil de encontrar e modificar funcionalidades específicas
3. **Reutilização**: Tipos e hooks podem ser importados independentemente
4. **Compatibilidade**: O arquivo original mantém todas as exportações
5. **Limite de linhas**: Nenhum arquivo excede 300 linhas

## Como Usar

A API permanece exatamente a mesma. Continue importando do arquivo `chart.tsx`:

```tsx
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartLegend,
  ChartConfig 
} from "@/components/ui/chart"
```

Ou importe diretamente dos arquivos específicos se precisar apenas de tipos ou hooks:

```tsx
import { ChartConfig } from "@/components/ui/chart-types"
import { useChart } from "@/components/ui/chart-context"
``` 