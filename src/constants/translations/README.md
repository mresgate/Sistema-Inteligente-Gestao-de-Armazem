# Estrutura de Traduções Refatorada

Este diretório contém as traduções do sistema organizadas de forma modular para melhor manutenibilidade.

## Estrutura dos Arquivos

### Arquivos Principais
- `en.ts` - Arquivo principal que combina todas as traduções em inglês
- `pt-PT.ts` - Traduções em português de Portugal
- `es.ts` - Traduções em espanhol
- `index.ts` - Arquivo de índice que exporta todas as traduções

### Arquivos Modulares (Inglês)
O arquivo `en.ts` foi refatorado em três módulos menores:

#### 1. `en-core.ts` (~200 linhas)
Contém as traduções principais do sistema:
- Navegação e Dashboard
- Gestão de Produtos
- Gestão de Inventário
- Estatísticas do Dashboard
- Filtros Avançados
- Sugestões Inteligentes
- Mensagens do Sistema
- Testemunhos
- Nomes de Produtos e Fornecedores
- Gestão de Fornecedores
- Centro de Notificações
- Detalhes de Produtos

#### 2. `en-features.ts` (~100 linhas)
Contém traduções de funcionalidades específicas:
- Relatórios Fiscais
- Scanner de Código de Barras
- Gestão de Armazém
- Assistente de Configuração (Onboarding)

#### 3. `en-ui.ts` (~100 linhas)
Contém traduções de interface e conteúdo estático:
- Configurações da Conta
- Página de Aterragem (Landing Page)
- Página 404
- Política de Privacidade
- Política de Cookies

## Benefícios da Refatoração

1. **Manutenibilidade**: Arquivos menores são mais fáceis de navegar e editar
2. **Organização**: Traduções agrupadas por contexto funcional
3. **Reutilização**: Módulos podem ser importados independentemente se necessário
4. **Limite de Linhas**: Cada arquivo tem menos de 300 linhas, facilitando a edição
5. **Compatibilidade**: Mantém a mesma API de exportação, não quebra código existente

## Como Usar

```typescript
// Importação continua funcionando como antes
import { enTranslations } from './constants/translations/en';

// Ou através do índice
import { translations } from './constants/translations';
const enTranslations = translations.en;
```

## Adicionando Novas Traduções

1. Identifique o contexto da tradução
2. Adicione ao arquivo apropriado:
   - `en-core.ts` para funcionalidades principais
   - `en-features.ts` para funcionalidades específicas
   - `en-ui.ts` para interface e conteúdo estático
3. O arquivo `en.ts` combina automaticamente todas as traduções

## Estrutura Recomendada para Outras Línguas

Para manter consistência, considere aplicar a mesma estrutura modular aos outros idiomas:
- `pt-PT-core.ts`
- `pt-PT-features.ts`
- `pt-PT-ui.ts`
- `es-core.ts`
- `es-features.ts`
- `es-ui.ts`

## Estrutura de Arquivos

```
translations/
├── index.ts          # Arquivo principal que combina todas as traduções
├── pt-PT.ts          # Traduções em Português de Portugal
├── en.ts             # Traduções em Inglês
├── es.ts             # Traduções em Espanhol
└── README.md         # Esta documentação
```

## Adicionando Novas Traduções

1. **Adicione a chave em todos os arquivos de idioma** (`pt-PT.ts`, `en.ts`, `es.ts`)
2. **Use a mesma chave** em todos os idiomas para manter consistência
3. **Siga o padrão de nomenclatura** existente (snake_case)

### Exemplo:
```typescript
// Em pt-PT.ts
'new_feature': 'Nova Funcionalidade',

// Em en.ts
'new_feature': 'New Feature',

// Em es.ts
'new_feature': 'Nueva Funcionalidad',
```

## Organização das Traduções

As traduções estão organizadas por seções com comentários:

- **Navigation and Dashboard**: Navegação e dashboard
- **Product Management**: Gestão de produtos
- **Inventory Management**: Gestão de inventário
- **Settings**: Configurações
- **System messages**: Mensagens do sistema
- **Landing page**: Página inicial
- **Scanner**: Scanner de código de barras
- **Warehouse**: Gestão de armazém
- **Notifications**: Notificações
- **Privacy and Cookies**: Políticas de privacidade e cookies

## Benefícios da Nova Estrutura

1. **Modularidade**: Cada idioma em arquivo separado
2. **Manutenibilidade**: Fácil de encontrar e editar traduções
3. **Escalabilidade**: Fácil adicionar novos idiomas
4. **Type Safety**: Tipagem TypeScript para chaves de tradução
5. **Organização**: Traduções organizadas por seções funcionais

## Adicionando um Novo Idioma

1. Crie um novo arquivo (ex: `fr.ts`)
2. Exporte as traduções seguindo o mesmo padrão
3. Adicione o novo idioma no `index.ts`
4. Atualize os tipos se necessário

```typescript
// Em index.ts
import { frTranslations } from './fr';

export const translations = {
  'pt-PT': ptPTTranslations,
  'en': enTranslations,
  'es': esTranslations,
  'fr': frTranslations, // Novo idioma
};
``` 