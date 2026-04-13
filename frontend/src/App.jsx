import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [eventos, setEventos] = useState([]);
  
  
  // Cuando use Docker, esto será dinámico.
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/eventos';

  const cargarEventos = async () => {
    try {
      const response = await axios.get(API_URL);
      setEventos(response.data);
    } catch (error) {
      console.error("Error cargando la bitácora", error);
    }
  };

  useEffect(() => {
    cargarEventos();
  }, []);

  return (
    <div className="container">
      <h1>🛡️ Bitácora de Auditoría de Seguridad</h1>
      <p>Registro centralizado de eventos e intrusiones.</p>
      
      <button onClick={cargarEventos}>🔄 Refrescar Logs</button>

      <table border="1" style={{ marginTop: '20px', width: '100%', textAlign: 'left' }}>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Tipo de Evento</th>
            <th>IP Origen</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          {eventos.length === 0 ? (
            <tr><td colSpan="4">No hay eventos registrados.</td></tr>
          ) : (
            eventos.map((evt) => (
              <tr key={evt._id}>
                <td>{new Date(evt.fecha).toLocaleString()}</td>
                <td><strong>{evt.tipo}</strong></td>
                <td>{evt.ip}</td>
                <td>{evt.descripcion}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default App