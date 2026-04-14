# Backend - LoginNavigation

Este es el backend de la aplicación LoginNavigation, construido con Express.js y MySQL.

## Requisitos

- Node.js 22.11.0 o superior
- MySQL 8.0 o superior (instalado localmente)

## Instalación

```bash
# Instalar dependencias
npm install
```

## Configuración

1. **MySQL debe estar corriendo** en `localhost` sin contraseña (por defecto)
   
   Si tu MySQL tiene contraseña, edita `db.js` y cambia:
   ```javascript
   password: '', // Aquí
   ```

2. **Crear la base de datos** (opcional, el servidor lo hace automáticamente):
   ```bash
   mysql -u root -e "CREATE DATABASE IF NOT EXISTS login_navigation;"
   ```

## Ejecución

```bash
# Modo producción
npm start

# Modo desarrollo (con hot reload)
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

## API Endpoints

### GET `/api/users`
Obtiene la lista de todos los usuarios (sin contraseñas).

**Respuesta:**
```json
[
  {
    "id": "seed-1",
    "name": "Demo User",
    "email": "demo@navigation.app"
  }
]
```

### POST `/api/login`
Autentica un usuario.

**Body:**
```json
{
  "email": "demo@navigation.app",
  "password": "123456"
}
```

**Respuesta (éxito):**
```json
{
  "ok": true,
  "message": "Bienvenido, Demo User.",
  "user": {
    "id": "seed-1",
    "name": "Demo User",
    "email": "demo@navigation.app"
  }
}
```

### POST `/api/register`
Registra un nuevo usuario.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "12345"
}
```

**Respuesta (éxito):**
```json
{
  "ok": true,
  "message": "Cuenta creada para John Doe.",
  "user": {
    "id": "user-1234567890",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### GET `/health`
Health check del servidor.

**Respuesta:**
```json
{
  "status": "ok"
}
```

## Estructura

- `server.js` - Punto de entrada principal
- `db.js` - Configuración y conexión a MySQL
- `routes.js` - Rutas de la API
- `package.json` - Dependencias

## Notas

- La base de datos `login_navigation` se crea automáticamente al iniciar el servidor
- Los emails se normalizan (lowercase) para evitar duplicados
- La tabla `users` incluye: id, name, email, password, created_at
