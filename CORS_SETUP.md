# Configuración CORS para la Aplicación Móvil

## Instalación de CORS en tu Backend

Si no tienes CORS instalado, ejecuta en tu backend:

```bash
npm install cors
```

## Configuración en tu app.js o server.js

Agrega esta configuración en tu archivo principal del servidor:

```javascript
const cors = require('cors');

// Configuración CORS para desarrollo
const corsOptions = {
  origin: [
    'http://localhost:19006', // Expo web
    'exp://localhost:19000', // Expo app
    'exp://172.29.6.216:19000', // Tu IP + puerto Expo
    'http://localhost:8081', // Metro bundler
    'http://localhost:8082', // Metro bundler (puerto alternativo)
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Aplicar CORS antes de las rutas
app.use(cors(corsOptions));

// O para desarrollo, puedes usar:
// app.use(cors()); // Permite todas las origins
```

## Configuración para Producción

```javascript
const corsOptions = {
  origin: [
    'https://tu-app-movil.com', // Tu dominio en producción
    'exp://exp.host/@tu-usuario/tu-app', // Expo published app
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
```

## Verificar que funcione

1. Inicia tu backend
2. Inicia la app móvil con `npx expo start`
3. Abre la app en tu dispositivo/emulador
4. Verifica en los logs del backend que las peticiones lleguen correctamente

## Headers de Seguridad Adicionales

También puedes agregar headers de seguridad:

```javascript
// Headers adicionales para seguridad
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,PATCH,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Content-Length, X-Requested-With');
  
  // Responder a preflight requests
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});
```

## Solución de Problemas

### Error: "Access to fetch blocked by CORS policy"

1. Verifica que CORS esté configurado en tu backend
2. Asegúrate de que la URL en `authService.js` sea correcta
3. Verifica que el puerto del backend esté correcto

### Error: "Network request failed"

1. Verifica que el backend esté corriendo
2. Cambia `localhost` por tu IP local en `authService.js`
3. Ejemplo: `http://192.168.1.100:3000/api`

### Para encontrar tu IP local:

**Windows:**
```cmd
ipconfig
```

**Mac/Linux:**
```bash
ifconfig
```

Busca tu dirección IP en la sección de tu adaptador de red activo.

## Configuración Final en authService.js

Actualiza la URL base en tu `authService.js`:

```javascript
// Para desarrollo local
const API_BASE_URL = 'http://172.29.6.216:3002/api';

// Tu configuración actual ya está actualizada
const API_BASE_URL = 'http://172.29.6.216:3002/api';
```
