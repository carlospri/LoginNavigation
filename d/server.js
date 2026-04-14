const express = require('express');
const cors = require('cors');
const { initDB } = require('./db');
const apiRoutes = require('./routes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api', apiRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ ok: false, message: 'Error interno del servidor' });
});

// Inicializar DB y arrancar servidor
async function start() {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`🚀 Backend ejecutándose en http://localhost:${PORT}`);
      console.log(`📍 API disponible en http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error('Error iniciando servidor:', error);
    process.exit(1);
  }
}

start();
