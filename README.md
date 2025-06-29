# Stock Savvy Shelf Flow - Sistema de Gestão Inteligente de Inventário

Um sistema moderno e completo para gestão de armazéns e controle de estoque, desenvolvido com tecnologias de ponta para oferecer máxima eficiência operacional. O sistema inclui funcionalidades avançadas como scanner de código de barras, gestão visual de armazém, relatórios fiscais e analytics em tempo real.

## 🚀 Características Principais

### 🏢 Gestão de Inventário Inteligente
- **Controle de estoque em tempo real** - Monitoramento instantâneo de níveis de estoque
- **Gestão completa de produtos** - Cadastro com códigos de barras, categorização e especificações
- **Rastreamento de movimentações** - Histórico detalhado de entradas, saídas e transferências
- **Alertas inteligentes** - Notificações automáticas para produtos em baixa quantidade
- **Inventário físico** - Contagem física com identificação de discrepâncias
- **Sugestões de reabastecimento** - IA para análise e recomendações automáticas

### 📊 Dashboard e Analytics Avançados
- **Dashboard interativo** - Visualização de dados em tempo real com filtros avançados
- **Gráficos dinâmicos** - Gráficos de linha, barras e pizza para análise de tendências
- **Métricas de performance** - Indicadores de produtividade e eficiência operacional
- **Filtros personalizáveis** - Por período, setor, fornecedor e categoria
- **Relatórios em tempo real** - Exportação de dados em múltiplos formatos

### 🔍 Scanner de Código de Barras
- **Escaneamento móvel** - Suporte para dispositivos móveis com Capacitor
- **Leitura manual** - Input para códigos digitados manualmente
- **Múltiplas ações** - Entrada, saída e consulta de produtos
- **Histórico de escaneamentos** - Registro completo de todas as operações
- **Confirmação visual** - Modal de confirmação antes de processar

### 🏗️ Gestão Visual de Armazém
- **Layout interativo** - Canvas drag-and-drop para organizar elementos
- **Elementos personalizáveis** - Prateleiras, pallets e zonas de carga
- **Controle de ocupação** - Monitoramento visual de capacidade e estoque
- **Zoom e navegação** - Controles de visualização e centralização
- **Persistência de dados** - Layout salvo automaticamente no localStorage

### 📋 Relatórios Fiscais
- **Modelos oficiais** - Modelo 22, Anexos A/B e IES
- **Exportação personalizada** - Múltiplos formatos (XLSX, CSV, PDF, XML)
- **Colunas selecionáveis** - Personalização dos dados exportados
- **Prazos automáticos** - Lembretes de datas de entrega
- **Geração automática** - Relatórios baseados em dados reais

### 👥 Gestão de Fornecedores
- **Cadastro completo** - Informações de contato, endereço e dados comerciais
- **Métricas de performance** - Confiabilidade, tempo de entrega e avaliações
- **Histórico de transações** - Rastreamento completo de relacionamentos
- **Status ativo/inativo** - Controle de fornecedores ativos
- **Comunicação integrada** - Envio de emails direto do sistema

### 📍 Controle de Localizações
- **Organização hierárquica** - Setores, corredores e prateleiras
- **Mapeamento visual** - Representação gráfica da estrutura do armazém
- **Filtros por localização** - Busca e filtragem por área
- **Gestão de espaços** - Controle de capacidade e ocupação

### 🔐 Autenticação e Segurança
- **Sistema multi-empresa** - Suporte para múltiplas organizações
- **Controle de acesso** - Permissões por usuário e perfil
- **Onboarding wizard** - Configuração inicial guiada
- **Sessões seguras** - Autenticação com validação
- **Log de auditoria** - Registro de todas as ações

### 🌐 Internacionalização
- **Múltiplos idiomas** - Português, Inglês e Espanhol
- **Interface adaptativa** - Tradução completa de todos os elementos
- **Formatação local** - Datas, números e moedas localizadas

## 🌍 Seleção de Fuso Horário (Master Admin)

A partir da aba **Configurações** do Painel Master Admin, agora é possível selecionar o fuso horário do sistema de forma avançada:

- **Modos de seleção**:
  - 🇪🇺 Europa: lista completa dos principais fusos europeus.
  - 🇧🇷 Brasil: todos os fusos brasileiros.
  - 🌍 Todos: busca online de todos os fusos horários disponíveis no mundo (via WorldTimeAPI).

- **Funcionalidades**:
  - Exibição da hora atual no fuso selecionado, atualizada em tempo real.
  - Card com informações detalhadas do fuso (país, offset, identificador).
  - Mudança instantânea do fuso horário do sistema, refletida em toda a interface.
  - Carregamento dinâmico dos dados via internet para a lista global.

**Como usar:**
1. Acesse o Painel Master Admin.
2. Vá até a aba "Configurações".
3. Escolha o modo de fusos (Europa, Brasil ou Todos).
4. Selecione o fuso desejado na lista.
5. A hora e as informações do sistema serão atualizadas automaticamente.

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca principal para interface
- **TypeScript** - Tipagem estática para maior segurança
- **Vite** - Build tool rápido para desenvolvimento
- **React Router DOM** - Roteamento da aplicação
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de esquemas

### UI/UX
- **Tailwind CSS** - Framework CSS utilitário
- **Shadcn/UI** - Componentes de interface modernos
- **Radix UI** - Componentes primitivos acessíveis
- **Lucide React** - Ícones modernos
- **Framer Motion** - Animações fluidas
- **Recharts** - Gráficos interativos

### Estado e Dados
- **TanStack React Query** - Gerenciamento de estado e cache
- **React Context** - Estado global da aplicação
- **LocalStorage** - Persistência local de dados

### Mobile e Scanner
- **Capacitor** - Framework para aplicações móveis
- **MLKit Barcode Scanning** - Escaneamento de códigos de barras
- **React DnD** - Drag and drop para gestão de armazém

### Utilitários
- **Date-fns** - Manipulação de datas
- **Class Variance Authority** - Variantes de componentes
- **Tailwind Merge** - Merge de classes CSS
- **Sonner** - Notificações toast

## 📋 Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn** ou **bun**
- **Navegador moderno** com suporte a ES6+
- **Dispositivo móvel** (opcional para scanner)

## 🚀 Instalação e Configuração

### 1. Clone o repositório
```bash
git clone <URL_DO_REPOSITORIO>
cd stock-savvy-shelf-flow
```

### 2. Instale as dependências
```bash
# Com npm
npm install

# Com yarn
yarn install

# Com bun
bun install
```

### 3. Configure as variáveis de ambiente
```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Configure suas variáveis no arquivo .env
VITE_API_URL=sua_url_da_api
VITE_APP_NAME=Stock Savvy Shelf Flow
VITE_TAWK_TO_ID=seu_id_tawk_to
```

### 4. Execute o projeto
```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 📱 Funcionalidades Detalhadas por Módulo

### 🏠 Landing Page
- **Design moderno** - Interface atrativa com gradientes e animações
- **Seções informativas** - Benefícios, funcionalidades e depoimentos
- **Chat integrado** - Suporte via Tawk.to
- **Responsivo** - Adaptação para todos os dispositivos
- **Políticas** - Cookies e privacidade

### 📊 Dashboard Principal
- **Visão geral** - Estatísticas em tempo real
- **Gráficos interativos** - Movimentações, distribuição por setor
- **Performance de fornecedores** - Métricas de entrega e confiabilidade
- **Filtros avançados** - Por período, setor, fornecedor e categoria
- **Movimentações recentes** - Histórico das últimas operações

### 📦 Gestão de Produtos
- **Cadastro completo** - Nome, categoria, código de barras, preço
- **Upload de imagens** - Fotos dos produtos
- **Categorização inteligente** - Organização por tipos
- **Controle de estoque** - Quantidade mínima e atual
- **Movimentações** - Entrada, saída e transferências
- **Busca e filtros** - Pesquisa avançada por múltiplos critérios

### 🔍 Scanner de Código de Barras
- **Escaneamento móvel** - Câmera integrada para dispositivos móveis
- **Input manual** - Digitação de códigos
- **Ações múltiplas** - Consulta, entrada e saída
- **Confirmação visual** - Modal de confirmação
- **Histórico completo** - Registro de todas as operações
- **Códigos demo** - Para testes e demonstração

### 🏗️ Gestão Visual de Armazém
- **Canvas interativo** - Área de trabalho drag-and-drop
- **Elementos personalizáveis** - Prateleiras, pallets, zonas de carga
- **Controles de visualização** - Zoom, centralização, reset
- **Toolbar de edição** - Modificação de propriedades
- **Indicadores visuais** - Cores baseadas na ocupação
- **Persistência** - Layout salvo automaticamente

### 📋 Relatórios Fiscais
- **Modelos oficiais** - Modelo 22, Anexos A/B, IES
- **Exportação flexível** - XLSX, CSV, PDF, XML
- **Colunas personalizáveis** - Seleção de dados a exportar
- **Prazos automáticos** - Lembretes de entrega
- **Geração em lote** - Múltiplos relatórios simultâneos

### 👥 Gestão de Fornecedores
- **Cadastro detalhado** - Dados completos de contato
- **Métricas de performance** - Confiabilidade, prazo de entrega
- **Histórico de pedidos** - Registro de transações
- **Comunicação integrada** - Envio de emails
- **Status de atividade** - Controle de fornecedores ativos

### 📍 Gestão de Localizações
- **Estrutura hierárquica** - Setores, corredores, prateleiras
- **Mapeamento visual** - Representação gráfica
- **Filtros avançados** - Busca por localização
- **Gestão de espaços** - Controle de capacidade

### 🔐 Autenticação e Onboarding
- **Sistema multi-empresa** - Suporte para múltiplas organizações
- **Wizard de configuração** - Setup inicial guiado
- **Gestão de permissões** - Controle de acesso por usuário
- **Integrações** - Conexão com serviços externos

### 🔔 Sistema de Notificações
- **Notificações em tempo real** - Alertas instantâneos
- **Categorização** - Por tipo e prioridade
- **Histórico completo** - Registro de todas as notificações
- **Filtros avançados** - Busca e organização

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de desenvolvimento
npm run build:dev        # Build para desenvolvimento

# Build e Deploy
npm run build            # Gera build de produção
npm run preview          # Preview da build local

# Qualidade de código
npm run lint             # Executa ESLint
npm run type-check       # Verificação de tipos TypeScript

# Otimização
npm run clean-deps       # Limpa dependências não utilizadas
npm run optimize-deps    # Otimiza dependências
npm run optimize-lockfile # Otimiza lockfile
npm run analyze-deps     # Analisa dependências

# Testes (quando implementados)
npm run test             # Executa testes unitários
npm run test:e2e         # Executa testes end-to-end
```

## 🌐 Deploy

### Deploy Manual
```bash
# Gerar build de produção
npm run build

# Os arquivos estarão na pasta 'dist'
# Faça upload para seu servidor web
```

### Deploy Automatizado
O projeto está configurado para deploy automático em:
- **Vercel** - Deploy automático via Git
- **Netlify** - Deploy contínuo
- **AWS S3 + CloudFront** - Hospedagem estática
- **Azure Static Web Apps** - Deploy integrado

## 📁 Estrutura do Projeto

```
src/
├── components/              # Componentes reutilizáveis
│   ├── ui/                 # Componentes base (shadcn/ui)
│   ├── auth/               # Componentes de autenticação
│   ├── landing/            # Componentes da página inicial
│   ├── dashboard/          # Componentes do dashboard
│   ├── product/            # Gestão de produtos
│   ├── inventory/          # Controle de inventário
│   ├── supplier/           # Gestão de fornecedores
│   ├── location/           # Gestão de localizações
│   ├── scanner/            # Scanner de código de barras
│   ├── warehouse/          # Gestão visual de armazém
│   ├── fiscal/             # Relatórios fiscais
│   ├── notifications/      # Sistema de notificações
│   └── admin/              # Painel administrativo
├── pages/                  # Páginas principais
├── contexts/               # Contextos React
├── hooks/                  # Hooks customizados
├── lib/                    # Utilitários e configurações
├── types/                  # Definições de tipos TypeScript
├── utils/                  # Funções auxiliares
├── constants/              # Constantes e traduções
│   └── translations/       # Arquivos de internacionalização
└── data/                   # Dados mockados
```

## 🎨 Design System

O projeto utiliza um design system consistente baseado em:
- **Shadcn/UI** - Componentes base
- **Tailwind CSS** - Sistema de design utilitário
- **Radix UI** - Componentes primitivos
- **Framer Motion** - Animações fluidas
- **Lucide React** - Ícones consistentes

## 🌍 Internacionalização

Sistema completo de tradução com suporte para:
- **Português (PT-PT)** - Idioma principal
- **Inglês (EN)** - Idioma secundário
- **Espanhol (ES)** - Idioma terciário

Estrutura de traduções organizada por:
- **Core** - Traduções principais
- **Features** - Funcionalidades específicas
- **UI** - Interface do usuário

## 📱 Suporte Mobile

- **Interface responsiva** - Adaptação para todos os dispositivos
- **Scanner móvel** - Integração com câmera via Capacitor
- **Touch-friendly** - Interface otimizada para toque
- **PWA ready** - Preparado para Progressive Web App

## 🔒 Segurança

- **Autenticação segura** - Sistema de login robusto
- **Validação de dados** - Zod para validação de esquemas
- **Controle de acesso** - Permissões por usuário
- **Log de auditoria** - Registro de ações importantes
- **HTTPS** - Comunicação criptografada

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

### Padrões de Código
- **TypeScript** - Tipagem estática obrigatória
- **ESLint** - Linting automático
- **Prettier** - Formatação de código
- **Conventional Commits** - Padrão de commits

## 📝 Licença

Este projeto está licenciado sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

Para suporte técnico ou dúvidas sobre o sistema:

- 📧 **Email**: suporte@stocksavvy.com
- 📞 **Telefone**: (351) 900-000-000
- 💬 **Chat**: Disponível 24/7 no sistema
- 📚 **Documentação**: [Link para documentação completa]
- 🐛 **Issues**: [GitHub Issues](https://github.com/seu-repo/issues)

## 🔄 Atualizações

O sistema é atualizado regularmente com:
- ✨ Novas funcionalidades
- 🚀 Melhorias de performance
- 🔒 Correções de segurança
- 🎨 Otimizações de UX/UI
- 🌍 Novos idiomas
- 📱 Melhorias mobile

## 📊 Métricas do Projeto

- **Componentes**: 100+ componentes reutilizáveis
- **Páginas**: 10+ páginas principais
- **Funcionalidades**: 20+ módulos principais
- **Idiomas**: 3 idiomas suportados
- **Tecnologias**: 15+ tecnologias integradas
- **Performance**: Otimizado para carregamento rápido

---

**Stock Savvy Shelf Flow** - Transformando a gestão de inventário com tecnologia de ponta! 🚀
