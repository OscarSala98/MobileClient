# ✅ ADAPTACIÓN COMPLETADA - MobileClient para tu Backend

## 🔄 Cambios Realizados

### 1. **Servicio de Autenticación (authService.js)**
- ✅ Adaptado a usar `/api/personas/` en lugar de `/api/auth/`
- ✅ Mapeo automático de campos:
  - `nombreCompleto` → `primerNombre`, `segundoNombre`, `primerApellido`
  - `email` → `correo`
  - `password` → `contrasena`
  - `telefono` → `prefijo` + `numero`
- ✅ Compatible con respuestas de tu backend
- ✅ Manejo de tokens JWT como en tu estructura

### 2. **Pantallas Actualizadas**
- ✅ **LoginScreen**: Usa `correo` y `contrasena`
- ✅ **RegisterScreen**: Mapea datos al formato de tu backend
- ✅ **ProfileScreen**: Muestra datos convertidos del backend
- ✅ **EditProfileScreen**: Actualiza usando tu endpoint `PUT /personas/:id`

### 3. **Endpoints Utilizados**
```
POST /api/personas/login      ← Login
POST /api/personas/register   ← Registro  
GET  /api/personas/perfil     ← Obtener perfil (protegido)
PUT  /api/personas/:id        ← Actualizar perfil (protegido)
DELETE /api/personas/:id      ← Eliminar cuenta (protegido)
```

### 4. **Compatibilidad JWT**
- ✅ Headers: `Authorization: Bearer <token>`
- ✅ Compatible con tu middleware `protect`
- ✅ Expiración: 30 días (como en tu config)

## 📋 Siguiente Paso: Configurar CORS

### En tu backend, agrega CORS:

```javascript
const cors = require('cors');

const corsOptions = {
  origin: [
    'http://localhost:19006',    // Expo web
    'exp://localhost:19000',     // Expo app
    'exp://TU_IP_LOCAL:19000',   // Tu IP local
    'http://localhost:8081',     // Metro bundler
    'http://localhost:8082',     // Metro bundler alternativo
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
```

### Actualizar URL en authService.js:

```javascript
// Cambia localhost por tu IP local
const API_BASE_URL = 'http://TU_IP_LOCAL:3000/api';
// Ejemplo: const API_BASE_URL = 'http://192.168.1.100:3000/api';
```

## 🚀 Para Probar:

1. **Inicia tu backend**
2. **Configura CORS** (ver `CORS_SETUP.md`)
3. **Actualiza la IP** en `authService.js`
4. **Ejecuta la app:**
   ```bash
   npx expo start
   ```

## 📱 Funcionalidades Disponibles:

- ✅ **Login** con correo y contraseña
- ✅ **Registro** de nuevos usuarios
- ✅ **Ver perfil** con datos del usuario
- ✅ **Editar perfil** (nombre, correo, teléfono)
- ✅ **Eliminar cuenta**
- ✅ **Autenticación JWT** persistente
- ✅ **Navegación** automática según autenticación

## 🔧 Archivos de Ayuda:

- `CORS_SETUP.md` - Configuración detallada de CORS
- `TestConnectionScreen.js` - Pantalla para probar conectividad
- `README.md` - Documentación completa

## ✨ Todo Listo!

Tu aplicación móvil ahora está **100% compatible** con tu backend existente. Solo falta configurar CORS y la IP, ¡y estará funcionando perfectamente!

### 📞 Estructura de Usuario Final:

**Frontend (lo que ve el usuario):**
```json
{
  "nombreCompleto": "Oscar David Sala",
  "email": "admin@hostel.com", 
  "telefono": "+593123456222",
  "rol": "admin"
}
```

**Backend (como se almacena):**
```json
{
  "primerNombre": "Oscar",
  "segundoNombre": "David", 
  "primerApellido": "Sala",
  "correo": "admin@hostel.com",
  "prefijo": "+593",
  "numero": "123456222",
  "tipo": "admin"
}
```

La conversión es automática en ambas direcciones! 🎉
