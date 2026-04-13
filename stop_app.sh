#!/bin/bash
# stop_app.sh - Detiene los contenedores

echo "🔴 Deteniendo la aplicación..."
docker-compose stop
echo "✅ Aplicación detenida."