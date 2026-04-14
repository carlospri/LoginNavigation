const express = require('express');
const { pool } = require('../db');

const router = express.Router();

const normalizeEmail = (value) => value.trim().toLowerCase();

// GET /api/users - Obtener todos los usuarios (sin contraseñas)
router.get('/users', async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, name, email FROM users ORDER BY created_at DESC'
    );
    res.json(users);
  } catch (error) {
    console.error('Error obteniendo usuarios:', error);
    res.status(500).json({ ok: false, message: 'Error del servidor' });
  }
});

// POST /api/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail || !password.trim()) {
      return res.json({
        ok: false,
        message: 'Completa tu correo y contraseña.',
      });
    }

    const [users] = await pool.execute(
      'SELECT id, name, email, password FROM users WHERE LOWER(email) = ?',
      [normalizedEmail]
    );

    if (users.length === 0 || users[0].password !== password) {
      return res.json({
        ok: false,
        message: 'El correo o la contraseña no coinciden.',
      });
    }

    const foundUser = users[0];
    res.json({
      ok: true,
      message: `Bienvenido, ${foundUser.name}.`,
      user: {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
      },
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ ok: false, message: 'Error del servidor' });
  }
});

// POST /api/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalizedName = name.trim();
    const normalizedEmail = normalizeEmail(email);
    const normalizedPassword = password.trim();

    if (!normalizedName || !normalizedEmail || !normalizedPassword) {
      return res.json({
        ok: false,
        message: 'Llena todos los campos para crear tu cuenta.',
      });
    }

    if (normalizedPassword.length < 4) {
      return res.json({
        ok: false,
        message: 'La contraseña debe tener al menos 4 caracteres.',
      });
    }

    // Verificar si email ya existe
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE LOWER(email) = ?',
      [normalizedEmail]
    );

    if (existingUsers.length > 0) {
      return res.json({
        ok: false,
        message: 'Ese correo ya está registrado.',
      });
    }

    const newUserId = `user-${Date.now()}`;

    await pool.execute(
      'INSERT INTO users (id, name, email, password) VALUES (?, ?, ?, ?)',
      [newUserId, normalizedName, normalizedEmail, normalizedPassword]
    );

    res.json({
      ok: true,
      message: `Cuenta creada para ${normalizedName}.`,
      user: {
        id: newUserId,
        name: normalizedName,
        email: normalizedEmail,
      },
    });
  } catch (error) {
    console.error('Error en register:', error);
    res.status(500).json({ ok: false, message: 'Error del servidor' });
  }
});

module.exports = router;
