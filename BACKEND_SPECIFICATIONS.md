# ESPECIFICACIONES DEL BACKEND PARA LA APLICACIÓN MÓVIL DEL HOSTAL

## Estructura de Base de Datos Requerida

### Tabla/Modelo de Usuario
```sql
Users {
  id: String (Primary Key)
  nombreCompleto: String (required)
  email: String (required, unique)
  telefono: String (required)
  password: String (required, hashed)
  rol: String (opcional, default: 'cliente')
  createdAt: DateTime
  updatedAt: DateTime
}
```

## Endpoints del Backend Requeridos

### 1. AUTENTICACIÓN

#### POST /api/auth/login
**Request Body:**
```json
{
  "email": "usuario@email.com",
  "password": "contraseña123"
}
```

**Response (Éxito 200):**
```json
{
  "success": true,
  "message": "Login exitoso",
  "token": "jwt_token_aqui",
  "user": {
    "id": "user_id",
    "nombreCompleto": "Oscar David Sala",
    "email": "admin@hostel.com",
    "telefono": "+593123456222",
    "rol": "admin"
  }
}
```

**Response (Error 401):**
```json
{
  "success": false,
  "message": "Credenciales inválidas"
}
```

#### POST /api/auth/register
**Request Body:**
```json
{
  "nombreCompleto": "Usuario Nuevo",
  "email": "nuevo@email.com",
  "telefono": "+593987654321",
  "password": "contraseña123"
}
```

**Response (Éxito 201):**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "token": "jwt_token_aqui",
  "user": {
    "id": "new_user_id",
    "nombreCompleto": "Usuario Nuevo",
    "email": "nuevo@email.com",
    "telefono": "+593987654321",
    "rol": "cliente"
  }
}
```

**Response (Error 400):**
```json
{
  "success": false,
  "message": "El email ya está registrado"
}
```

#### GET /api/auth/verify
**Headers:**
```
Authorization: Bearer jwt_token_aqui
```

**Response (Éxito 200):**
```json
{
  "success": true,
  "message": "Token válido",
  "user": {
    "id": "user_id",
    "nombreCompleto": "Oscar David Sala",
    "email": "admin@hostel.com",
    "telefono": "+593123456222",
    "rol": "admin"
  }
}
```

**Response (Error 401):**
```json
{
  "success": false,
  "message": "Token inválido o expirado"
}
```

### 2. GESTIÓN DE USUARIO

#### PUT /api/user/profile
**Headers:**
```
Authorization: Bearer jwt_token_aqui
```

**Request Body:**
```json
{
  "nombreCompleto": "Oscar David Sala Actualizado",
  "email": "nuevoemail@hostel.com",
  "telefono": "+593123456789"
}
```

**Response (Éxito 200):**
```json
{
  "success": true,
  "message": "Perfil actualizado exitosamente",
  "user": {
    "id": "user_id",
    "nombreCompleto": "Oscar David Sala Actualizado",
    "email": "nuevoemail@hostel.com",
    "telefono": "+593123456789",
    "rol": "admin"
  }
}
```

#### DELETE /api/user/account
**Headers:**
```
Authorization: Bearer jwt_token_aqui
```

**Response (Éxito 200):**
```json
{
  "success": true,
  "message": "Cuenta eliminada exitosamente"
}
```

**Response (Error 404):**
```json
{
  "success": false,
  "message": "Usuario no encontrado"
}
```

#### GET /api/user/profile
**Headers:**
```
Authorization: Bearer jwt_token_aqui
```

**Response (Éxito 200):**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "nombreCompleto": "Oscar David Sala",
    "email": "admin@hostel.com",
    "telefono": "+593123456222",
    "rol": "admin",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

## Configuración JWT

### Configuración recomendada:
- **Algoritmo:** HS256
- **Expiración:** 24 horas (24h)
- **Secret:** Variable de entorno (JWT_SECRET)

### Payload del token:
```json
{
  "userId": "user_id",
  "email": "usuario@email.com",
  "rol": "cliente",
  "iat": timestamp,
  "exp": timestamp
}
```

## Middleware de Autenticación

Necesitas un middleware que:
1. Extraiga el token del header `Authorization: Bearer <token>`
2. Verifique la validez del token
3. Añada la información del usuario a `req.user`

## Variables de Entorno Necesarias

```env
# Base de datos
DATABASE_URL=tu_url_de_base_de_datos

# JWT
JWT_SECRET=tu_secreto_super_seguro_aqui
JWT_EXPIRES_IN=24h

# Servidor
PORT=3000
NODE_ENV=development

# CORS (para permitir requests desde la app móvil)
ALLOWED_ORIGINS=*
```

## Configuración CORS

Necesitas configurar CORS para permitir requests desde la aplicación móvil:

```javascript
// Ejemplo para Express.js
app.use(cors({
  origin: ['http://localhost:19006', 'exp://192.168.1.100:19000'], // URLs de Expo
  credentials: true
}));
```

## Validaciones Requeridas

### Registro:
- Email único y válido
- Nombre completo (mínimo 3 caracteres)
- Teléfono válido
- Contraseña (mínimo 6 caracteres)

### Login:
- Email válido
- Contraseña requerida

### Actualización de perfil:
- Email único (si se cambia)
- Nombre completo válido
- Teléfono válido

## Códigos de Estado HTTP

- **200:** Operación exitosa
- **201:** Recurso creado exitosamente
- **400:** Error de validación/datos inválidos
- **401:** No autorizado/credenciales inválidas
- **404:** Recurso no encontrado
- **409:** Conflicto (ej: email ya existe)
- **500:** Error interno del servidor

## Seguridad

1. **Hash de contraseñas:** Usa bcrypt
2. **Validación de entrada:** Sanitiza y valida todos los inputs
3. **Rate limiting:** Limita requests por IP
4. **Headers de seguridad:** Usa helmet.js
5. **HTTPS:** En producción, usa siempre HTTPS

## Estructura de Carpetas Recomendada del Backend

```
backend/
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── user.js
│   └── utils/
│       ├── jwt.js
│       └── validation.js
├── .env
├── package.json
└── server.js
```
