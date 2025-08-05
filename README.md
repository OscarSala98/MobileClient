# Aplicación Móvil - Hostal Novel

Esta es la aplicación móvil para el sistema de gestión del Hostal Novel, desarrollada con React Native y Expo.

## Características Implementadas

### 🔐 Autenticación
- **Login:** Inicio de sesión con email y contraseña
- **Registro:** Creación de nuevas cuentas de usuario
- **JWT:** Autenticación segura con tokens JWT
- **Validación automática:** Verificación de tokens al abrir la app

### 👤 Gestión de Perfil
- **Visualización:** Muestra información completa del usuario
- **Edición:** Permite actualizar datos personales
- **Eliminación:** Opción para eliminar la cuenta
- **Persistencia:** Los datos se mantienen localmente

### 🧭 Navegación
- **Stack Navigation:** Navegación fluida entre pantallas
- **Navegación condicional:** Diferentes flujos para usuarios autenticados y no autenticados
- **Headers personalizados:** Diseño consistente en toda la app

## Estructura del Proyecto

```
MobileClient/
├── src/
│   ├── components/
│   │   └── AppNavigator.js       # Navegación principal
│   ├── config/
│   │   └── apiConfig.js          # Configuración de API
│   ├── screens/
│   │   ├── LoginScreen.js        # Pantalla de login
│   │   ├── RegisterScreen.js     # Pantalla de registro
│   │   ├── ProfileScreen.js      # Pantalla de perfil
│   │   └── EditProfileScreen.js  # Pantalla de edición
│   └── services/
│       └── authService.js        # Servicios de autenticación
├── App.js                        # Componente principal
├── package.json
└── BACKEND_SPECIFICATIONS.md     # Especificaciones del backend
```

## Instalación y Configuración

### 1. Instalar dependencias
```bash
cd MobileClient
npm install
```

### 2. Configurar la conexión con tu backend
Actualiza la URL del backend en `src/services/authService.js`:
```javascript
const API_BASE_URL = 'http://TU_IP_LOCAL:3000/api';
// Ejemplo: const API_BASE_URL = 'http://192.168.1.100:3000/api';
```

### 3. Configurar CORS en tu backend
Ver el archivo `CORS_SETUP.md` para instrucciones detalladas.

### 4. Ejecutar la aplicación
```bash
npx expo start
```

## Compatibilidad con tu Backend

La aplicación está configurada para funcionar con tu estructura de backend existente:

### ✅ Modelo de Persona
- **Campos:** `primerNombre`, `segundoNombre`, `primerApellido`, `prefijo`, `numero`, `correo`, `contrasena`, `tipo`
- **Rutas:** `/api/personas/`
- **Middleware:** Compatible con tu `protect` y `authorize`

### ✅ Endpoints Utilizados
- `POST /api/personas/login` - Inicio de sesión
- `POST /api/personas/register` - Registro 
- `GET /api/personas/perfil` - Obtener perfil (protegido)
- `PUT /api/personas/:id` - Actualizar perfil (protegido)
- `DELETE /api/personas/:id` - Eliminar cuenta (protegido)

### ✅ Autenticación JWT
- Compatible con tu generación de tokens
- Usa el middleware `protect` existente
- Expiración de 30 días (como en tu configuración)

## Funcionalidades por Pantalla

### 🔑 Login Screen
- Validación de campos requeridos
- Autenticación con email y contraseña
- Navegación a registro
- Manejo de errores

### 📝 Register Screen
- Formulario completo de registro
- Validación de email y contraseñas
- Verificación de contraseñas coincidentes
- Creación automática de sesión

### 👤 Profile Screen
- Información personal del usuario
- Avatar con inicial del nombre
- Botones de acción (editar, cerrar sesión, eliminar)
- Información de contacto del hostal

### ✏️ Edit Profile Screen
- Formulario pre-rellenado con datos actuales
- Validaciones en tiempo real
- Confirmación antes de cancelar
- Actualización automática del perfil

## Backend Requerido

La aplicación requiere un backend con los siguientes endpoints:

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `GET /api/auth/verify` - Verificar token

### Usuario
- `PUT /api/user/profile` - Actualizar perfil
- `DELETE /api/user/account` - Eliminar cuenta

Ver `BACKEND_SPECIFICATIONS.md` para detalles completos.

## Tecnologías Utilizadas

- **React Native** - Framework de desarrollo móvil
- **Expo** - Plataforma de desarrollo
- **React Navigation** - Navegación entre pantallas
- **AsyncStorage** - Almacenamiento local
- **Axios** - Cliente HTTP para APIs
- **JWT** - Autenticación con tokens

## Configuración del Backend

### Variables de entorno necesarias:
```env
JWT_SECRET=tu_secreto_super_seguro
DATABASE_URL=tu_url_de_base_de_datos
PORT=3000
```

### Modelo de Usuario esperado:
```javascript
{
  id: String,
  nombreCompleto: String,
  email: String (unique),
  telefono: String,
  password: String (hashed),
  rol: String
}
```

## Próximas Funcionalidades

- [ ] Recuperación de contraseña
- [ ] Subida de foto de perfil
- [ ] Notificaciones push
- [ ] Sistema de reservas
- [ ] Historial de actividades
- [ ] Configuración de notificaciones

## Desarrollo

### Para agregar nuevas pantallas:
1. Crear el componente en `src/screens/`
2. Agregar la ruta en `AppNavigator.js`
3. Implementar la lógica de navegación

### Para agregar nuevos servicios:
1. Crear el archivo en `src/services/`
2. Importar y usar en los componentes necesarios
3. Manejar errores apropiadamente

## Soporte

Para soporte técnico, contacta al equipo de desarrollo o revisa la documentación del backend.
