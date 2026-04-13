const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// --- 2: Generación de Logs Físicos ---
const logDirectory = path.join(__dirname, 'logs');
// Si la carpeta logs no existe, la creamos
if (!fs.existsSync(logDirectory)) {
    fs.mkdirSync(logDirectory, { recursive: true });
}
const logFilePath = path.join(logDirectory, 'app.log');

// Función para escribir en el archivo app.log
const writeLog = (message, level = 'INFO') => {
    // INFO: Mensaje
    const date = new Date();
    const timestamp = date.toISOString().replace('T', ' ').substring(0, 19);
    const logLine = `[${timestamp}] ${level}: ${message}\n`;
    
    fs.appendFileSync(logFilePath, logLine);
    console.log(logLine.trim());
};

// --- Configuración de Base de Datos (MongoDB) ---
// apuntará a localhost
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/auditoria_db';

mongoose.connect(MONGO_URI)
    .then(() => writeLog('Conexión exitosa a la base de datos', 'INFO'))
    .catch((err) => writeLog(`Fallo en conexión a base de datos: ${err.message}`, 'ERROR'));

// --- Esquema de Base de Datos ---
const EventoSchema = new mongoose.Schema({
    tipo: String,
    ip: String,
    descripcion: String,
    fecha: { type: Date, default: Date.now }
});
const Evento = mongoose.model('Evento', EventoSchema);

// --- Rutas de la API ---
app.get('/api/eventos', async (req, res) => {
    try {
        const eventos = await Evento.find().sort({ fecha: -1 });
        writeLog('Consulta de eventos realizada exitosamente', 'INFO');
        res.json(eventos);
    } catch (error) {
        writeLog('Error al consultar eventos', 'ERROR');
        res.status(500).json({ error: 'Error del servidor' });
    }
});

app.post('/api/eventos', async (req, res) => {
    try {
        const nuevoEvento = new Evento(req.body);
        await nuevoEvento.save();
        writeLog(`Nuevo evento registrado: ${req.body.tipo} desde ${req.body.ip}`, 'INFO');
        res.status(201).json(nuevoEvento);
    } catch (error) {
        writeLog('Error al guardar nuevo evento', 'ERROR');
        res.status(400).json({ error: 'Bad Request' });
    }
});

// --- Iniciar Servidor ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    writeLog(`Servidor Backend iniciado en el puerto ${PORT}`, 'INFO');
});