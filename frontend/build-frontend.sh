#!/bin/bash

echo "🔄 Construindo frontend profissional..."

cd /home/carlos/impressora-orchestrator/frontend

# Instale dependências
echo "📦 Instalando dependências..."
npm install

# Construa o projeto
echo "🏗️  Construindo projeto..."
npm run build

echo "✅ Frontend construído com sucesso!"
echo "📁 Arquivos em: frontend/dist/"
echo "🌐 Acesse: http://localhost:8080"
