import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { authService } from '../services/authService';

const EditProfileScreen = ({ navigation, route }) => {
  const { userData: initialUserData } = route.params;
  const [formData, setFormData] = useState({
    primerNombre: '',
    segundoNombre: '',
    primerApellido: '',
    prefijo: '+593',
    numero: '',
    correo: '',
  });
  const [loading, setLoading] = useState(false);

  // Función helper para separar nombres
  const parseUserData = (userData) => {
    console.log('🔍 Parseando datos de usuario:', userData);
    
    let primerNombre = '';
    let segundoNombre = '';
    let primerApellido = '';
    let prefijo = '+593';
    let numero = '';
    let correo = '';

    // 1. Priorizar campos separados si están disponibles
    if (userData.primerNombre) {
      primerNombre = userData.primerNombre;
      segundoNombre = userData.segundoNombre || '';
      primerApellido = userData.primerApellido || '';
    } else if (userData.nombreCompleto && userData.nombreCompleto.trim()) {
      // 2. Fallback a separar el nombre completo
      const nombres = userData.nombreCompleto.trim().split(/\s+/); // Split por cualquier whitespace
      console.log('🔨 Separando nombreCompleto:', nombres);
      
      primerNombre = nombres[0] || '';
      
      if (nombres.length >= 3) {
        // Caso: Primer Segundo Apellido
        segundoNombre = nombres[1] || '';
        primerApellido = nombres.slice(2).join(' ') || '';
      } else if (nombres.length === 2) {
        // Caso: Primer Apellido o Primer Segundo
        // Asumimos que es Primer Apellido
        primerApellido = nombres[1] || '';
      }
    }

    // 3. Manejar teléfono
    if (userData.numero) {
      prefijo = userData.prefijo || '+593';
      numero = userData.numero;
    } else if (userData.telefono) {
      const tel = userData.telefono.toString();
      if (tel.startsWith('+593')) {
        prefijo = '+593';
        numero = tel.replace('+593', '');
      } else if (tel.startsWith('593')) {
        prefijo = '+593';
        numero = tel.replace('593', '');
      } else {
        numero = tel;
      }
    }

    // 4. Manejar correo
    correo = userData.correo || userData.email || '';

    const result = {
      primerNombre,
      segundoNombre,
      primerApellido,
      prefijo,
      numero,
      correo,
    };

    console.log('✅ Datos parseados:', result);
    return result;
  };

  useEffect(() => {
    console.log('🏁 EditProfileScreen iniciando con datos:', initialUserData);
    
    if (initialUserData) {
      const parsedData = parseUserData(initialUserData);
      setFormData(parsedData);
    }
  }, [initialUserData]);

  const handleInputChange = (field, value) => {
    console.log(`📝 Cambiando ${field}:`, value);
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: value
      };
      console.log('📊 FormData actualizado:', newData);
      return newData;
    });
  };

  const validateForm = () => {
    const { primerNombre, primerApellido, correo, numero } = formData;
    
    if (!primerNombre || !primerApellido || !correo || !numero) {
      Alert.alert('Error', 'Por favor complete los campos obligatorios');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      Alert.alert('Error', 'Por favor ingrese un correo válido');
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Crear objeto con formato esperado por el servicio
      const updateData = {
        nombreCompleto: `${formData.primerNombre} ${formData.segundoNombre} ${formData.primerApellido}`.trim(),
        email: formData.correo,
        telefono: `${formData.prefijo}${formData.numero}`,
        // Campos adicionales para el backend
        primerNombre: formData.primerNombre,
        segundoNombre: formData.segundoNombre,
        primerApellido: formData.primerApellido,
        prefijo: formData.prefijo,
        numero: formData.numero,
        correo: formData.correo
      };
      
      console.log('💾 Enviando datos de actualización:', updateData);
      const response = await authService.updateProfile(updateData);
      Alert.alert('Éxito', 'Perfil actualizado correctamente', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      console.error('❌ Error actualizando perfil:', error);
      Alert.alert('Error', error.message || 'Error al actualizar el perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancelar',
      '¿Estás seguro que deseas cancelar? Los cambios no se guardarán.',
      [
        { text: 'Continuar editando', style: 'cancel' },
        { text: 'Cancelar', style: 'destructive', onPress: () => navigation.goBack() },
      ]
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Editar Perfil</Text>
          <Text style={styles.subtitle}>Actualiza tu información personal</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Primer Nombre</Text>
              <TextInput
                style={styles.input}
                placeholder="Primer Nombre"
                value={formData.primerNombre}
                onChangeText={(value) => handleInputChange('primerNombre', value)}
                autoComplete="given-name"
              />
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Segundo Nombre</Text>
              <TextInput
                style={styles.input}
                placeholder="Segundo Nombre"
                value={formData.segundoNombre}
                onChangeText={(value) => handleInputChange('segundoNombre', value)}
                autoComplete="additional-name"
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Primer Apellido</Text>
              <TextInput
                style={styles.input}
                placeholder="Primer Apellido"
                value={formData.primerApellido}
                onChangeText={(value) => handleInputChange('primerApellido', value)}
                autoComplete="family-name"
              />
            </View>
            <View style={styles.halfWidth}>
              <Text style={styles.label}>Teléfono</Text>
              <View style={styles.phoneContainer}>
                <TextInput
                  style={styles.phonePrefix}
                  value={formData.prefijo}
                  onChangeText={(value) => handleInputChange('prefijo', value)}
                  keyboardType="phone-pad"
                />
                <TextInput
                  style={styles.phoneNumber}
                  placeholder="123456789"
                  value={formData.numero}
                  onChangeText={(value) => handleInputChange('numero', value)}
                  keyboardType="phone-pad"
                  autoComplete="tel"
                />
              </View>
            </View>
          </View>

          <Text style={styles.label}>Correo Electrónico</Text>
          <TextInput
            style={styles.fullInput}
            placeholder="Correo Electrónico"
            value={formData.correo}
            onChangeText={(value) => handleInputChange('correo', value)}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={[styles.button, styles.saveButton, loading && styles.buttonDisabled]} 
              onPress={handleSave}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? 'Guardando...' : 'Guardar Cambios'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.button, styles.cancelButton]} 
              onPress={handleCancel}
              disabled={loading}
            >
              <Text style={[styles.buttonText, styles.cancelButtonText]}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Información importante</Text>
          <Text style={styles.infoText}>
            • Los cambios se aplicarán inmediatamente después de guardar
          </Text>
          <Text style={styles.infoText}>
            • Para cambiar tu contraseña, contacta al administrador
          </Text>
          <Text style={styles.infoText}>
            • Asegúrate de que tu correo electrónico sea válido para recibir notificaciones
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  halfWidth: {
    width: '48%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  fullInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  phoneContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  phonePrefix: {
    width: 60,
    padding: 12,
    fontSize: 16,
    textAlign: 'center',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },
  phoneNumber: {
    flex: 1,
    padding: 12,
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 20,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  saveButton: {
    backgroundColor: '#2ecc71',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#95a5a6',
  },
  buttonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButtonText: {
    color: '#95a5a6',
  },
  infoContainer: {
    backgroundColor: '#ecf0f1',
    padding: 20,
    borderRadius: 10,
    marginTop: 10,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
    lineHeight: 20,
  },
});

export default EditProfileScreen;
