#!/bin/bash

echo "Corrigindo problema de build do Vite..."

cd /home/carlos/impressora-orchestrator/frontend

# Remova node_modules se existir
rm -rf node_modules package-lock.json dist

# Crie estrutura básica se não existir
if [ ! -f "index.html" ]; then
    echo '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>App</title></head><body><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>' > index.html
fi

if [ ! -d "src" ]; then
    mkdir -p src
fi

if [ ! -f "src/main.jsx" ]; then
    echo 'import React from "react"; import ReactDOM from "react-dom/client"; import App from "./App"; ReactDOM.createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);' > src/main.jsx
fi

if [ ! -f "src/App.jsx" ]; then
    echo 'export default function App() { return <h1>Hello World</h1>; }' > src/App.jsx
fi

# Instale dependências
npm install

# Teste build localmente
echo "Testando build local..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build local funcionou!"
else
    echo "❌ Build local falhou, verificando erros..."
fi

echo "Pronto para tentar docker-compose novamente."
