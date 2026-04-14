#!/bin/bash
# Quick start script para LoginNavigation con Backend

echo "🚀 LoginNavigation - Backend Setup"
echo "=================================="

# Verificar MySQL
echo "⏳ Verificando MySQL..."
mysql -u root -e "SELECT 1" 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ MySQL detectado"
else
    echo "❌ MySQL no está corriendo o no está accesible"
    echo "   Por favor inicia MySQL e intenta de nuevo"
    exit 1
fi

# Instalar dependencias del backend
echo ""
echo "📦 Instalando dependencias del backend..."
cd d
npm install
if [ $? -ne 0 ]; then
    echo "❌ Error instalando backend"
    exit 1
fi
echo "✅ Backend listo"

# Instalar dependencias del frontend
cd ..
echo ""
echo "📦 Instalando dependencias del frontend..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Error instalando frontend"
    exit 1
fi
echo "✅ Frontend listo"

echo ""
echo "════════════════════════════════════════"
echo "✨ Todo listo! Próximos pasos:"
echo "════════════════════════════════════════"
echo ""
echo "1. En una terminal, inicia el backend:"
echo "   cd d && npm start"
echo ""
echo "2. En otra terminal, inicia la app:"
echo "   npm start"
echo ""
echo "Credenciales de demo:"
echo "  Email: demo@navigation.app"
echo "  Password: 123456"
echo ""
