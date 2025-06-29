# Otimização do Lockfile

## Por que não dividir o package-lock.json?

O arquivo `package-lock.json` **NÃO deve ser dividido** pelos seguintes motivos:

1. **Integridade**: Garante versões exatas das dependências
2. **Reprodutibilidade**: Assegura builds consistentes
3. **Funcionalidade**: Quebraria o npm/yarn se dividido
4. **Auto-geração**: É regenerado automaticamente

## Estratégias de Otimização

### 1. Usar .npmrc
```bash
# Reduzir tamanho do lockfile
package-lock=false
production=true
ignore-scripts=true
```

### 2. Limpar dependências desnecessárias
```bash
npm run clean-deps
npm run optimize-lockfile
npm run analyze-deps
```

### 3. Remover dependências não utilizadas
```bash
npm prune
npm dedupe
```

### 4. Usar apenas dependências de produção
```bash
npm ci --only=production
```

## Dependências que podem ser removidas

- `lovable-tagger`: Ferramenta de desenvolvimento opcional
- Dependências duplicadas
- Dependências de desenvolvimento em produção

## Monitoramento

- Verificar tamanho do lockfile regularmente
- Analisar dependências com `npm ls --depth=0`
- Usar ferramentas como `npm-check` para dependências desatualizadas

## Alternativas para projetos grandes

1. **Monorepo**: Usar workspaces do npm
2. **Yarn**: Usar yarn.lock que pode ser mais eficiente
3. **pnpm**: Usar pnpm-lock.yaml que é mais compacto 