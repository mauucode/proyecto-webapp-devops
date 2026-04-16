# 🛡️ Bitácora de Auditoría de Seguridad - Arquitectura DevOps

**Autor:** Mauricio Nuñez Pulido
**Rol:** Ingeniero de Desarrollo de Software

## 📋 Descripción del Proyecto
Este proyecto implementa una solución completa (Full-Stack) para el registro y monitoreo centralizado de eventos e intrusiones de seguridad (SIEM básico). La aplicación está diseñada bajo principios de arquitectura en la nube y metodologías DevOps, asegurando alta disponibilidad, portabilidad y automatización.

## 🏗️ Stack Tecnológico y Herramientas DevOps
* **Frontend:** React.js (Vite) - Interfaz estilo SaaS Dark Mode.
* **Backend:** Node.js con Express (API RESTful).
* **Base de Datos:** MongoDB.
* **Infraestructura como Código (IaC):** AWS CloudFormation (`template.yaml`).
* **Containerización:** Docker & Docker Compose.
* **Orquestación y Automatización:** Scripts en Bash (`.sh`) y tareas programadas en Linux (Cronjobs).
* **Cloud Provider:** Amazon Web Services (EC2).

## 📂 Estructura del Repositorio
```text
project/
│
├── backend/                # API RESTful, modelos de Mongoose y rutas de eventos.
├── frontend/               # UI en React, conexión a API e interfaz de monitoreo.
├── cloudformation/         # Plantillas IaC para aprovisionamiento de AWS.
│   └── template.yaml
├── docker-compose.yml      # Orquestador de contenedores (Frontend, Backend, DB).
├── deploy.sh               # Script de construcción y despliegue inicial.
├── start_app.sh            # Script para levantar los servicios.
├── stop_app.sh             # Script para detener los servicios y liberar memoria.
└── README.md               # Documentación central.
```

## 🚀 Guía de Despliegue y Ejecución

1. **Despliegue Inicial (Build):** Reconstruye las imágenes de Docker y levanta la infraestructura por primera vez.
```bash
./deploy.sh
```

2. **Iniciar Servicios:** Levanta los contenedores en segundo plano (Modo Detached).
```bash
./start_app.sh
```

3. **Detener Servicios:** Apaga los contenedores de forma segura sin perder los datos de volumen.
```bash
./stop_app.sh
```

## ⚙️ Automatización de Infraestructura (Cron)
Para optimizar los costos y recursos de cómputo en la nube, el servidor EC2 cuenta con tareas programadas nativas que controlan el ciclo de vida de los contenedores ajustadas al huso horario de Monterrey (`America/Monterrey`):

* **08:00 hrs:** Ejecución automática de `start_app.sh`
* **20:00 hrs:** Ejecución automática de `stop_app.sh`
