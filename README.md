# 🛡️ Bitácora de Auditoría de Seguridad - Arquitectura DevOps

**Estudiante:** Mauricio Nuñez Pulido
**Carrera:** Ingeniería de Desarrollo de Software - 4to Semestre
**Institución:** Tecmilenio

## 📋 Descripción del Proyecto
Esta aplicación es una **Bitácora de Auditoría de Seguridad** diseñada para centralizar registros de eventos e intrusiones. El objetivo es proporcionar a un analista de ciberseguridad una interfaz clara para monitorear intentos de ataques (como SQL Injection, Fuerza Bruta o Malware) detectados en una infraestructura.

El proyecto demuestra la integración de una arquitectura Full-Stack containerizada, desplegada automáticamente en la nube (AWS) mediante prácticas de DevOps.

## 🏗️ Arquitectura de la Solución
La solución sigue un modelo de microservicios orquestados por Docker:
- **Usuario** → Accede vía Navegador → **Instancia EC2 (AWS)**
- **EC2** contiene un Orquestador (**Docker Compose**) con 3 capas:
    1. **Frontend:** Interfaz de usuario en React.
    2. **Backend:** API REST en Node.js que procesa los eventos.
    3. **Base de Datos:** MongoDB para persistencia de logs.

## 🛠️ Tecnologías Utilizadas
* **Cloud:** AWS (EC2, CloudFormation, Security Groups).
* **Contenedores:** Docker & Docker Compose.
* **Frontend:** React.js + Vite (Tailwind CSS para UI).
* **Backend:** Node.js + Express.
* **DB:** MongoDB (NoSQL).
* **Automatización:** Bash Scripting & Cron.

## 🔌 Puertos Utilizados
| Servicio | Puerto | Descripción |
| :--- | :--- | :--- |
| **Frontend** | `5173` | Acceso a la interfaz web de la bitácora. |
| **Backend (API)** | `5000` | Punto de enlace para recepción y consulta de datos. |
| **MongoDB** | `27017` | Puerto interno de comunicación de base de datos. |
| **SSH** | `22` | Acceso administrativo a la terminal del servidor. |

## 💻 Instrucciones de Ejecución Local
Para correr el proyecto en tu propia computadora:
1. Asegúrate de tener **Docker Desktop** instalado.
2. Clona el repositorio y entra a la carpeta: `cd proyecto-webapp-devops`.
3. Levanta los servicios:
```bash
docker-compose up -d --build
```
4. Accede en tu navegador a: `http://localhost:5173`.

## ☁️ Instrucciones de Despliegue en EC2
Para desplegar en el servidor de AWS:
1. Conectarse vía SSH a la instancia.
2. Ejecutar el script de despliegue automatizado:
```bash
./deploy.sh
```
3. El script configurará las imágenes y levantará los contenedores automáticamente.
4. Accede vía web a: `http://<IP-PUBLICA-EC2>:5173`.

## 🤖 Automatización (Cronjobs)
El sistema incluye tareas programadas para optimizar costos en la nube:
* **Encendido (Start):** 08:00 AM (MTY) — Ejecuta `./start_app.sh`
* **Apagado (Stop):** 08:00 PM (MTY) — Ejecuta `./stop_app.sh`
