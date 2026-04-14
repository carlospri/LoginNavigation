# 🚀 Quick Start Guide

## Requisitos
- **Node.js 22.11.0+** 
- **MySQL 8.0+** (corriendo en localhost, sin contraseña)

## 5 Minutos para Empezar

### 1. Backend (Terminal 1)
```bash
cd d
npm install
npm start
```
Verás: `🚀 Backend ejecutándose en http://localhost:3000`

### 2. Frontend (Terminal 2)
```bash
npm install
npm start
```

### 3. Prueba
- Email: `demo@navigation.app`
- Password: `123456`
- O crea una cuenta nueva

## 📁 Archivos Importantes

| Archivo | Propósito |
|---------|-----------|
| `d/server.js` | Punto de entrada del backend |
| `d/routes.js` | Endpoints: `/login`, `/register`, `/users` |
| `src/presentation/hooks/apiClient.ts` | Cliente HTTP |
| `src/presentation/hooks/useAuth.tsx` | Hook de autenticación |
| `BACKEND_MIGRATION.md` | Documentación técnica completa |

## 🔧 Configurar MySQL

Si tu MySQL tiene contraseña, edita `d/db.js`:

```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'TU_CONTRASEÑA', // ← Aquí
  database: 'login_navigation',
  // ...
});
```

## 📝 Base de Datos

Se crea automáticamente con tabla:
```sql
CREATE TABLE users (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔗 API Endpoints

```
POST   http://localhost:3000/api/login    - Autenticar usuario
POST   http://localhost:3000/api/register - Crear cuenta
GET    http://localhost:3000/api/users    - Listar usuarios
GET    http://localhost:3000/health       - Health check
```

## ❓ Troubleshooting

**Error: "Connection refused"**
- Verifica que MySQL está corriendo: `mysql -u root`
- Verifica que el backend está en puerto 3000

**Error: "Cannot find module"**
```bash
cd d && npm install  # Backend deps
npm install          # Frontend deps
```

**Error: EADDRINUSE (puerto 3000 en uso)**
- Cambia el puerto en `d/server.js`:
  ```javascript
  const PORT = 3001; // Cambiar aquí
  ```

## 📚 Documentación Completa

- `BACKEND_MIGRATION.md` - Guía de migración (lee primero)
- `ARCHITECTURE.md` - Diagramas de arquitectura
- `d/README.md` - Especificación de la API

## ✅ Cambios en la Lógica

✓ Los hooks preservan su lógica original  
✓ Las validaciones son idénticas  
✓ Los mensajes de error son iguales  
✓ Solo cambió dónde se guardan los datos (MySQL en lugar de arrays)  

## 🎯 ¿Qué sigue?

1. Revisar `BACKEND_MIGRATION.md` para entender la arquitectura
2. Personalizar credenciales de MySQL si es necesario
3. En producción: mover credenciales a variables de entorno
4. Agregar autenticación (JWT) si es necesario
5. Agregar más endpoints según necesidades

---

**¿Todo funciona?** ¡Excelente! Ya tienes un app con backend MySQL completo.
