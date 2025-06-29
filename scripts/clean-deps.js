const fs = require('fs');
const path = require('path');

// Script para limpar dependências desnecessárias
function cleanDependencies() {
  console.log('🧹 Limpando dependências desnecessárias...');
  
  // Verificar se existem dependências duplicadas
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  // Lista de dependências que podem ser removidas se não estiverem sendo usadas
  const potentialUnusedDeps = [
    'lovable-tagger', // Ferramenta de desenvolvimento que pode não ser necessária
  ];
  
  console.log('📦 Dependências atuais:', Object.keys(packageJson.dependencies || {}));
  console.log('🔧 DevDependencies atuais:', Object.keys(packageJson.devDependencies || {}));
  
  // Verificar tamanho do lockfile
  const lockfilePath = 'package-lock.json';
  if (fs.existsSync(lockfilePath)) {
    const stats = fs.statSync(lockfilePath);
    const sizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`📊 Tamanho do package-lock.json: ${sizeInMB} MB`);
  }
}

cleanDependencies(); 