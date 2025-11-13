// server.js (dentro de la carpeta wasi-maki-backend)

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg'); 

// --- CONFIGURACIÓN DE LA BASE DE DATOS (¡LISTO CON TU CLAVE!) ---
const pool = new Pool({
  user: 'postgres', 
  host: 'localhost',
  database: 'wasi_maki_db', 
  password: 'Pillaca71204265', // <<--- ¡CORREGIDO!
  port: 5432,
});

const app = express();
const PORT = 5000; 

app.use(cors()); 
app.use(express.json());

// --- ENDPOINT: OBTENER NEGOCIOS ---
app.get('/api/negocios', async (req, res) => {
    try {
        const result = await pool.query('SELECT nombre, categoria, lat, lng FROM negocios WHERE estado = $1', ['Aprobado']);
        res.json(result.rows); 
    } catch (err) {
        console.error('Error al obtener negocios:', err);
        res.status(500).send("Error del servidor al obtener datos.");
    }
});

// --- INICIAR EL SERVIDOR ---
app.listen(PORT, () => {
    console.log(`🚀 Servidor Wasi Maki corriendo en http://localhost:${PORT}`);
});