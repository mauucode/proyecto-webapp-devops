#!/bin/bash
# deploy.sh - Script maestro de despliegue

echo "🚀 Iniciando proceso de despliegue de la Bitácora de Auditoría..."

# Aseguramos tener la última versión del código (simulando la actualización del repo)
echo "📥 Obteniendo últimos cambios de GitHub..."
git pull origin main

# Construimos y levantamos los contenedores en modo 'detached' (segundo plano)
echo "🐳 Construyendo y levantando contenedores con Docker Compose..."
docker-compose down
docker-compose up --build -d

echo "✅ Despliegue finalizado exitosamente. La aplicación está corriendo."