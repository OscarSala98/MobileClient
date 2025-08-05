// Configuración del backend - Adaptado a tu estructura existente
export const API_CONFIG = {
  // Cambia esta URL por la de tu backend
  BASE_URL: 'http://172.29.6.216:3002/api', // Para desarrollo local
  // BASE_URL: 'https://tu-backend.herokuapp.com/api', // Para producción
  
  // Endpoints basados en tu backend existente
  ENDPOINTS: {
    // Autenticación - usando /personas
    LOGIN: '/personas/login',
    REGISTER: '/personas/register',
    PROFILE: '/personas/perfil',
    
    // Usuario - usando /personas
    UPDATE_PROFILE: '/personas', // + /:id
    DELETE_ACCOUNT: '/personas', // + /:id
    GET_PROFILE: '/personas/perfil',
    
    // Búsquedas específicas
    SEARCH_BY_EMAIL: '/personas/correo', // + /:correo
    SEARCH_BY_TYPE: '/personas/tipo', // + /:tipo
    SEARCH_BY_NAME: '/personas/buscar', // + ?nombre=...
  },
  
  // Configuración de timeouts
  TIMEOUT: 10000, // 10 segundos
};

// Configuración de AsyncStorage keys
export const STORAGE_KEYS = {
  JWT_TOKEN: 'jwt_token',
  USER_DATA: 'user_data',
};

// Mapeo de campos entre frontend y backend
export const FIELD_MAPPING = {
  // Frontend -> Backend
  FRONTEND_TO_BACKEND: {
    nombreCompleto: (value) => {
      const parts = value.trim().split(' ');
      return {
        primerNombre: parts[0] || '',
        segundoNombre: parts[1] || '',
        primerApellido: parts[2] || parts[1] || '',
      };
    },
    email: 'correo',
    telefono: (value) => ({
      prefijo: '+593',
      numero: value.replace('+593', '').replace(/\s/g, ''),
    }),
    password: 'contrasena',
    rol: 'tipo',
  },
  
  // Backend -> Frontend
  BACKEND_TO_FRONTEND: {
    correo: 'email',
    contrasena: 'password',
    tipo: 'rol',
    fullName: (persona) => 
      `${persona.primerNombre || ''} ${persona.segundoNombre || ''} ${persona.primerApellido || ''}`.trim(),
    fullPhone: (persona) => 
      `${persona.prefijo || '+593'}${persona.numero || ''}`,
  },
};
