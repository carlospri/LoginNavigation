const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Cambia esto si tu MySQL tiene contraseña
  database: 'login_navigation',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Crear tabla si no existe
async function initDB() {
  const connection = await pool.getConnection();
  try {
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Insertar usuario seed si no existe
    const [users] = await connection.execute(
      'SELECT * FROM users WHERE id = ?',
      ['seed-1']
    );

    if (users.length === 0) {
      await connection.execute(
        'INSERT INTO users (id, name, email, password) VALUES (?, ?, ?, ?)',
        ['seed-1', 'Demo User', 'demo@navigation.app', '123456']
      );
    }

    console.log('✓ Base de datos inicializada');
  } catch (error) {
    console.error('Error inicializando BD:', error);
  } finally {
    connection.release();
  }
}

module.exports = { pool, initDB };
