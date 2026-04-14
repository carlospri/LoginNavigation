# Guía de Migración: Hooks con Backend MySQL

## Resumen de Cambios

Se ha refactorizado la aplicación para usar un backend MySQL en lugar de mantener el estado en memoria con arrays.

### ¿Qué cambió?

#### **Antes (Arrays en memoria)**
```typescript
// useAuth.tsx
let usersStore = [...seedUsers];  // Array en memoria
const foundUser = usersStore.find(...);
usersStore = [...usersStore, newUser];
```

#### **Ahora (Backend MySQL)**
```typescript
// useAuth.tsx usa apiClient
const result = await apiClient.login(email, password);
const users = await apiClient.getUsers();
```

## Estructura Nueva

```
LoginNavigation/
├── src/
│   └── presentation/
│       └── hooks/
│           ├── useAuth.tsx           (Modificado - usa apiClient)
│           ├── useLoginForm.ts        (Modificado - maneja async)
│           ├── useRegisterForm.ts     (Modificado - maneja async)
│           └── apiClient.ts           ✨ NUEVO - Cliente HTTP
├── d/
│   ├── server.js                      ✨ NUEVO - Express server
│   ├── db.js                          ✨ NUEVO - Conexión MySQL
│   ├── routes.js                      ✨ NUEVO - Rutas API
│   ├── package.json                   ✨ NUEVO
│   └── README.md                      ✨ NUEVO
└── package.json                       (Modificado - axios agregado)
```

## Cómo Correr

### 1. Instalar dependencias del frontend
```bash
cd LoginNavigation
npm install
```

### 2. Instalar y correr el backend
```bash
cd d
npm install
npm start
```

El backend estará en `http://localhost:3000`

### 3. Correr la app
En otra terminal:
```bash
npm start
```

## Cambios en los Hooks

### `useAuth.tsx`
- **Antes**: `login()` y `register()` eran síncronos
- **Ahora**: Son `async` y retornan promises
- **Efecto**: Los datos se sincronización con MySQL automáticamente
- **Listeners**: Se mantienen igual para notificar cambios

### `useLoginForm.ts` y `useRegisterForm.ts`
- **Antes**: Llamaban `login()` directamente y esperaban resultado inmediato
- **Ahora**: Esperan con `await` y manejan `isLoading`
- **Beneficio**: Mejor UX con estados de carga

### `apiClient.ts` (Nuevo)
- Capa de abstracción entre hooks y API
- Métodos: `login()`, `register()`, `getUsers()`
- Manejo de errores de conexión
- Base URL configurable: `http://localhost:3000/api`

## Lógica de Negocio

**No cambió nada importante:**
- Validaciones: Las mismas
- Mensajes de error: Los mismos
- Normalizaciones: Las mismas (email lowercase, trim, etc.)
- Patrón Observer: Se mantiene con listeners y notifyListeners()

**Lo que cambió:**
- **Persistencia**: De arrays en memoria → MySQL
- **Sincronización**: De inmediata → Con latencia de red
- **Durabilidad**: Los datos persisten entre sesiones

## Database Schema

```sql
CREATE TABLE users (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Se crea automáticamente al iniciar el backend.

## Configuración MySQL

Por defecto:
- Host: `localhost`
- User: `root`
- Password: (vacío)
- Database: `login_navigation`

Para cambiar, edita `d/db.js`:
```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // ← Aquí
  database: 'login_navigation',
  // ...
});
```

## Testing

Los tests existentes pueden necesitar ajustes debido a los cambios async. Recomendaciones:

1. Mockear `apiClient` en tests
2. Usar `waitFor` para promises
3. Verificar que los listeners se disparan correctamente

## Troubleshooting

**Error: "Cannot find module 'mysql2'"**
```bash
cd d && npm install
```

**Error: "Connection refused"**
Asegúrate que MySQL está corriendo y el backend inició.

**Error: "ECONNREFUSED" en la app**
Verifica que el backend está corriendo en `http://localhost:3000`
