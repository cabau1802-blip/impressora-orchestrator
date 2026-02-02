#!/bin/bash

echo "Corrigindo ícones do lucide-react..."

# Lista de substituições
declare -A icon_map=(
  ["Print"]="Printer"
  ["Dashboard"]="LayoutDashboard"
  ["BarChart"]="BarChart3"
  ["Notifications"]="Bell"
  ["Person"]="User"
  ["Logout"]="LogOut"
  ["AlertCircle"]="AlertTriangle"
  ["Edit"]="Edit2"
  ["Trash2"]="Trash2"
  ["Power"]="Power"
  ["Wifi"]="Wifi"
  ["WifiOff"]="WifiOff"
  ["Eye"]="Eye"
  ["MoreVertical"]="MoreVertical"
  ["CheckCircle"]="CheckCircle2"
  ["XCircle"]="XCircle"
  ["Plus"]="Plus"
  ["RefreshCw"]="RefreshCw"
  ["TrendingUp"]="TrendingUp"
  ["Users"]="Users"
  ["FileText"]="FileText"
)

# Função para corrigir ícones
fix_file() {
  local file="$1"
  local temp_file="${file}.tmp"
  
  cp "$file" "$temp_file"
  
  for old_icon in "${!icon_map[@]}"; do
    new_icon="${icon_map[$old_icon]}"
    # Substitui no import
    sed -i "s/\b${old_icon}\b,/${new_icon},/g" "$temp_file"
    sed -i "s/\b${old_icon}\b as/${new_icon} as/g" "$temp_file"
  done
  
  mv "$temp_file" "$file"
}

# Aplicar correções
for file in src/layouts/DashboardLayout.jsx src/pages/DashboardPage.jsx src/components/dashboard/PrintersTable.jsx; do
  if [ -f "$file" ]; then
    echo "Corrigindo $file"
    fix_file "$file"
  fi
done

echo "Correção concluída!"
