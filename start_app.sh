#!/bin/bash
# start_app.sh - Enciende los contenedores previamente creados

echo "🟢 Iniciando la aplicación..."
# Navegamos al directorio del proyecto (Ajustar la ruta real en EC2 si es necesario)
# cd /home/ec2-user/proyecto-webapp-devops 

docker-compose start
echo "✅ Aplicación en línea."