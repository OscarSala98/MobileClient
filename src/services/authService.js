import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

// Configura la URL base de tu backend aquí
const API_BASE_URL = 'http://172.29.6.216:3002/api'; // Tu backend

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar el token JWT a las peticiones
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const authService = {
  // Login de usuario - adaptado a tu backend
  login: async (correo, contrasena) => {
    try {
      console.log('🔐 Intentando login con:', { correo, contrasena: '***' });
      const response = await api.post('/personas/login', {
        correo,
        contrasena,
      });
      
      console.log('📡 Respuesta de login:', response.data);
      
      if (response.data.token) {
        await AsyncStorage.setItem('jwt_token', response.data.token);
        console.log('💾 Token guardado');
        
        // Guardar datos del usuario recibidos en el login
        if (response.data.id || response.data.primerNombre) {
          // Los datos vienen directamente en response.data
          const userData = {
            id: response.data.id,
            nombreCompleto: `${response.data.primerNombre || ''} ${response.data.segundoNombre || ''} ${response.data.primerApellido || ''}`.trim(),
            email: response.data.correo,
            telefono: `${response.data.prefijo || '+593'}${response.data.numero || ''}`,
            rol: response.data.tipo,
            // Campos adicionales
            primerNombre: response.data.primerNombre,
            segundoNombre: response.data.segundoNombre,
            primerApellido: response.data.primerApellido,
            prefijo: response.data.prefijo,
            numero: response.data.numero,
            correo: response.data.correo,
            tipo: response.data.tipo
          };
          
          await AsyncStorage.setItem('user_data', JSON.stringify(userData));
          console.log('💾 Datos de usuario guardados:', userData);
        }
      }
      
      return response.data;
    } catch (error) {
      console.error('❌ Error en login:', error);
      console.error('❌ Error response:', error.response?.data);
      throw error.response?.data || error.message;
    }
  },

  // Registro de usuario - adaptado a tu backend
  register: async (userData) => {
    try {
      console.log('📝 Datos de registro recibidos:', userData);
      
      // Mapear los datos del frontend a la estructura de tu backend
      const backendData = {
        primerNombre: userData.primerNombre || '',
        segundoNombre: userData.segundoNombre || '',
        primerApellido: userData.primerApellido || '',
        prefijo: userData.prefijo || '+593', 
        numero: userData.numero || userData.telefono?.replace('+593', '') || '',
        correo: userData.correo || userData.email,
        contrasena: userData.contrasena || userData.password,
        tipo: 'usuario' // Tipo por defecto
      };

      console.log('🔄 Datos mapeados para backend:', backendData);
      const response = await api.post('/personas/register', backendData);
      
      if (response.data.token) {
        await AsyncStorage.setItem('jwt_token', response.data.token);
        await AsyncStorage.setItem('user_data', JSON.stringify(response.data));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Logout
  logout: async () => {
    try {
      await AsyncStorage.removeItem('jwt_token');
      await AsyncStorage.removeItem('user_data');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  },

  // Obtener token actual
  getToken: async () => {
    try {
      return await AsyncStorage.getItem('jwt_token');
    } catch (error) {
      return null;
    }
  },

  // Obtener datos del usuario
  getUserData: async () => {
    try {
      const userData = await AsyncStorage.getItem('user_data');
      console.log('📱 Datos en AsyncStorage:', userData);
      
      if (userData) {
        const parsed = JSON.parse(userData);
        console.log('🔄 Datos parseados:', parsed);
        
        // Si los datos ya están en el formato correcto, devolverlos
        if (parsed.nombreCompleto && parsed.email) {
          return parsed;
        }
        
        // Si están en formato de backend, mapearlos
        const mappedData = {
          id: parsed.id,
          nombreCompleto: `${parsed.primerNombre || ''} ${parsed.segundoNombre || ''} ${parsed.primerApellido || ''}`.trim(),
          email: parsed.correo || parsed.email,
          telefono: `${parsed.prefijo || '+593'}${parsed.numero || ''}` || parsed.telefono,
          rol: parsed.tipo || parsed.rol
        };
        
        console.log('✅ Datos mapeados desde local:', mappedData);
        return mappedData;
      }
      return null;
    } catch (error) {
      console.error('❌ Error en getUserData:', error);
      return null;
    }
  },

  // Obtener perfil del usuario autenticado
  getProfile: async () => {
    try {
      console.log('🌐 Haciendo petición a /personas/perfil...');
      const response = await api.get('/personas/perfil');
      console.log('📡 Respuesta del servidor:', response.data);
      
      if (response.data) {
        const persona = response.data;
        console.log('👤 Datos de persona recibidos:', persona);
        
        // Mapear los datos del backend al formato esperado por el frontend
        const userData = {
          id: persona.id,
          nombreCompleto: `${persona.primerNombre || ''} ${persona.segundoNombre || ''} ${persona.primerApellido || ''}`.trim(),
          email: persona.correo,
          telefono: `${persona.prefijo || '+593'}${persona.numero || ''}`,
          rol: persona.tipo,
          // Campos adicionales del backend
          primerNombre: persona.primerNombre,
          segundoNombre: persona.segundoNombre,
          primerApellido: persona.primerApellido,
          prefijo: persona.prefijo,
          numero: persona.numero,
          correo: persona.correo,
          tipo: persona.tipo
        };
        
        console.log('🔄 Datos mapeados para frontend:', userData);
        
        // Actualizar datos locales
        await AsyncStorage.setItem('user_data', JSON.stringify(userData));
        return userData;
      }
      
      return response.data;
    } catch (error) {
      console.error('❌ Error en getProfile:', error);
      console.error('❌ Error response:', error.response?.data);
      console.error('❌ Error status:', error.response?.status);
      throw error.response?.data || error.message;
    }
  },

  // Actualizar perfil - adaptado a tu backend
  updateProfile: async (userData) => {
    try {
      const currentUser = await authService.getUserData();
      if (!currentUser || !currentUser.id) {
        throw new Error('Usuario no encontrado');
      }

      // Mapear los datos del frontend a la estructura de tu backend
      const backendData = {
        primerNombre: userData.nombreCompleto.split(' ')[0] || '',
        segundoNombre: userData.nombreCompleto.split(' ')[1] || '',
        primerApellido: userData.nombreCompleto.split(' ')[2] || userData.nombreCompleto.split(' ')[1] || '',
        prefijo: '+593',
        numero: userData.telefono ? userData.telefono.replace('+593', '') : '',
        correo: userData.email
      };

      const response = await api.put(`/personas/${currentUser.id}`, backendData);
      
      if (response.data && response.data.personas && response.data.personas[0]) {
        const updatedPersona = response.data.personas[0];
        const updatedUserData = {
          id: response.data.id || currentUser.id,
          nombreCompleto: `${updatedPersona.primerNombre || ''} ${updatedPersona.segundoNombre || ''} ${updatedPersona.primerApellido || ''}`.trim(),
          email: updatedPersona.correo,
          telefono: `${updatedPersona.prefijo || '+593'}${updatedPersona.numero || ''}`,
          rol: updatedPersona.tipo || currentUser.rol
        };
        
        await AsyncStorage.setItem('user_data', JSON.stringify(updatedUserData));
        return { user: updatedUserData };
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Eliminar cuenta - adaptado a tu backend
  deleteAccount: async () => {
    try {
      console.log('🗑️ Iniciando eliminación de cuenta...');
      const currentUser = await authService.getUserData();
      console.log('👤 Usuario actual:', currentUser);
      
      if (!currentUser || !currentUser.id) {
        throw new Error('Usuario no encontrado');
      }

      console.log(`🔥 Eliminando usuario con ID: ${currentUser.id}`);
      const response = await api.delete(`/personas/${currentUser.id}`);
      console.log('✅ Respuesta de eliminación:', response.data);
      
      // Limpiar datos locales después de eliminar exitosamente
      await authService.logout();
      return response.data;
    } catch (error) {
      console.error('❌ Error en deleteAccount:', error);
      console.error('❌ Error response:', error.response?.data);
      console.error('❌ Error status:', error.response?.status);
      throw error.response?.data || error.message;
    }
  },

  // Verificar si el token es válido - usando el endpoint de perfil
  isTokenValid: async () => {
    try {
      const response = await api.get('/personas/perfil');
      return response.status === 200;
    } catch (error) {
      return false;
    }
  },
};
