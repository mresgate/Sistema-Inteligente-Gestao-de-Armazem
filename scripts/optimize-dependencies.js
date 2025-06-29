#!/usr/bin/env node

/**
 * Script para otimizar dependências do projeto
 * Analisa e sugere melhorias nas dependências
 */

import fs from 'fs';
import path from 'path';

// Dependências que podem ser removidas ou otimizadas
const OPTIMIZATION_SUGGESTIONS = {
  // Dependências que podem ser removidas se não estiverem sendo usadas
  potentiallyUnused: [
    '@capacitor/android', // Se não estiver desenvolvendo para Android
    '@capacitor/cli', // Se não estiver usando CLI
    'lovable-tagger', // Ferramenta de desenvolvimento
  ],
  
  // Dependências que podem ser consolidadas
  consolidation: {
    '@radix-ui/*': 'Considerar usar apenas os componentes que realmente usa',
    'react-dnd + react-dnd-html5-backend': 'Se não estiver usando drag-and-drop'
  },
  
  // Versões que podem ser atualizadas
  outdated: [
    // Verificar com: npm outdated
  ]
};

function analyzeDependencies() {
  console.log('🔍 Analisando dependências do projeto...\n');
  
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  console.log('📊 Estatísticas:');
  console.log(`- Dependências de produção: ${Object.keys(packageJson.dependencies).length}`);
  console.log(`- Dependências de desenvolvimento: ${Object.keys(packageJson.devDependencies).length}`);
  console.log(`- Total: ${Object.keys(packageJson.dependencies).length + Object.keys(packageJson.devDependencies).length}\n`);
  
  console.log('💡 Sugestões de otimização:');
  
  // Verificar dependências potencialmente não utilizadas
  console.log('\n🔴 Dependências que podem ser removidas:');
  OPTIMIZATION_SUGGESTIONS.potentiallyUnused.forEach(dep => {
    if (packageJson.dependencies[dep] || packageJson.devDependencies[dep]) {
      console.log(`  - ${dep}: Verificar se está sendo usado no código`);
    }
  });
  
  // Verificar consolidações
  console.log('\n🟡 Consolidações sugeridas:');
  Object.entries(OPTIMIZATION_SUGGESTIONS.consolidation).forEach(([pattern, suggestion]) => {
    console.log(`  - ${pattern}: ${suggestion}`);
  });
  
  console.log('\n✅ Ações recomendadas:');
  console.log('1. Execute: npm prune (remove dependências não utilizadas)');
  console.log('2. Execute: npm dedupe (remove duplicatas)');
  console.log('3. Considere migrar para Bun: bun install');
  console.log('4. Use: npm ls --depth=0 (para ver dependências diretas)');
}

analyzeDependencies(); 