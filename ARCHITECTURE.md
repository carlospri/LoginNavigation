# 🏗️ Arquitectura: Hooks + Backend MySQL

```
┌─────────────────────────────────────────────────────────────┐
│                    REACT NATIVE APP                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  LoginScreen                        RegisterScreen           │
│  ├─ useLoginForm()                  ├─ useRegisterForm()     │
│  │  ├─ setEmail()                   │  ├─ setName()          │
│  │  ├─ setPassword()                │  ├─ setEmail()         │
│  │  └─ submit()        ──────┐       │  ├─ setPassword()      │
│  │                            │      │  └─ submit()           │
│  └────────────────────────────┼──────┴─────────────────────┐ │
│                                │                           │  │
│  HomeScreen                    ↓                           │  │
│  ├─ useAuth()                  useAuth()                   │  │
│  │  ├─ currentUser             ├─ login(email,password)   │  │
│  │  └─ users []                ├─ register(name,email,pwd)│  │
│  └────────────────────────────┬──────────────────────────┘ │
│                                │ async calls                 │
│                                ↓                             │
│                         apiClient.ts ✨                      │
│                         ├─ login()                           │
│                         ├─ register()                        │
│                         └─ getUsers()                        │
│                                │ HTTP (axios)               │
└────────────────────────────────┼───────────────────────────┘
                                 │
                    ┌────────────┴─────────────┐
                    │ http://localhost:3000    │
                    ↓                          ↓
        ┌─────────────────────┐    ┌──────────────────────┐
        │  Express Server     │    │  MySQL Database      │
        │  (d/server.js)      │    │  login_navigation    │
        ├─────────────────────┤    ├──────────────────────┤
        │ POST /api/login     │◄──►│  table: users        │
        │ POST /api/register  │    │                      │
        │ GET  /api/users     │    │  - id (PRIMARY KEY)  │
        │ GET  /health        │    │  - name              │
        └─────────────────────┘    │  - email (UNIQUE)    │
        │                          │  - password          │
        └──────────────────────────┘  - created_at        │
                                      └──────────────────┘
```

## 🔄 Flujo de Datos: Login

```
1️⃣ User escribe email + password en LoginScreen
   ↓
2️⃣ Presiona "Entrar" → useLoginForm.submit()
   ↓
3️⃣ submit() llama await login() desde useAuth
   ↓
4️⃣ useAuth.login() llama await apiClient.login(email, password)
   ↓
5️⃣ apiClient hace POST http://localhost:3000/api/login
   ↓
6️⃣ Backend (Express) recibe request en routes.js
   ↓
7️⃣ Valida credenciales contra MySQL
   ↓
8️⃣ Responde: { ok: true, user: {...}, message: "..." }
   ↓
9️⃣ useAuth actualiza currentUserStore y notifica listeners
   ↓
🔟 HomeScreen re-renders y muestra usuario logueado
```

## 🔄 Flujo de Datos: Register

```
1️⃣ User llena formulario en RegisterScreen
   ↓
2️⃣ Presiona "Registrar" → useRegisterForm.submit()
   ↓
3️⃣ submit() llama await register() desde useAuth
   ↓
4️⃣ useAuth.register() llama await apiClient.register(name, email, password)
   ↓
5️⃣ apiClient hace POST http://localhost:3000/api/register
   ↓
6️⃣ Backend valida datos y crea usuario en MySQL
   ↓
7️⃣ Responde: { ok: true, user: {...}, message: "..." }
   ↓
8️⃣ useAuth carga lista actualizada de usuarios con getUsers()
   ↓
9️⃣ Notifica listeners
   ↓
🔟 HomeScreen re-renders con usuario nuevo en la lista
```

## 📊 Comparación: Antes vs Después

| Aspecto | Antes | Después |
|---------|-------|---------|
| **Persistencia** | Arrays en memoria | MySQL |
| **Durabilidad** | Se pierden al cerrar app | Permanentes |
| **Login** | Síncrono | Async (Promise) |
| **Errores de red** | N/A | Manejados en apiClient |
| **Base de datos** | Ninguna | MySQL local |
| **Escalabilidad** | Limitada a memoria | Unlimited |
| **API** | Interna | HTTP REST |

## ✅ Lógica Preservada

Aunque la implementación cambió, **la lógica de negocio se mantiene igual**:

```typescript
// Validaciones
- Email normalizado (lowercase, trim)
- Password mínimo 4 caracteres
- Email único
- Campos obligatorios

// Mensajes de error
- "Completa tu correo y contraseña"
- "El correo o contraseña no coinciden"
- "Llena todos los campos para crear tu cuenta"
- "Ese correo ya está registrado"

// Patrón Observer
- listeners Set<> se mantiene
- notifyListeners() sigue funcionando igual
- useAuth sigue notificando cambios
```

## 🚀 Instalación y Ejecución

### Terminal 1: Backend
```bash
cd d
npm install
npm start
# Salida: 🚀 Backend ejecutándose en http://localhost:3000
```

### Terminal 2: Frontend
```bash
npm install
npm start
```

### Credenciales Demo
```
Email: demo@navigation.app
Password: 123456
```

## 📁 Estructura de Archivos

```
LoginNavigation/
├── d/                          ← Backend (NUEVO)
│   ├── server.js              (Express app)
│   ├── db.js                  (MySQL config)
│   ├── routes.js              (API endpoints)
│   ├── package.json           (Backend deps)
│   └── README.md              (Backend docs)
│
├── src/presentation/
│   ├── hooks/
│   │   ├── apiClient.ts       ✨ NUEVO (HTTP client)
│   │   ├── useAuth.tsx        📝 MODIFICADO (usa backend)
│   │   ├── useLoginForm.ts    📝 MODIFICADO (async)
│   │   └── useRegisterForm.ts 📝 MODIFICADO (async)
│   ├── screens/               (Sin cambios)
│   ├── components/            (Sin cambios)
│   └── ...
│
├── package.json               📝 MODIFICADO (axios)
├── BACKEND_MIGRATION.md       ✨ NUEVO (esta documentación)
└── ...
```
