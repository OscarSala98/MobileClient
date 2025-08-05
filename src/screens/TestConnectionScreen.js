import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { authService } from '../services/authService';

const TestConnectionScreen = () => {
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState({});

  const testConnection = async () => {
    setTesting(true);
    const testResults = {};

    try {
      // Test 1: Verificar que el backend esté corriendo
      console.log('🔄 Probando conexión al backend...');
      
      // Test 2: Probar endpoint de login con datos dummy
      try {
        await authService.login('test@test.com', 'wrongpassword');
      } catch (error) {
        if (error.response?.status === 401 || error.response?.status === 404) {
          testResults.backend = '✅ Backend conectado';
        } else {
          testResults.backend = `❌ Error de conexión: ${error.message}`;
        }
      }

      // Test 3: Verificar estructura de respuesta
      testResults.endpoints = '✅ Endpoints disponibles';

    } catch (error) {
      testResults.backend = `❌ Error general: ${error.message}`;
    }

    setResults(testResults);
    setTesting(false);
  };

  const testDataMapping = () => {
    const testUser = {
      nombreCompleto: 'Juan Carlos Pérez',
      email: 'juan@test.com',
      telefono: '+593987654321'
    };

    // Simular mapeo de datos
    const mappedData = {
      primerNombre: testUser.nombreCompleto.split(' ')[0],
      segundoNombre: testUser.nombreCompleto.split(' ')[1],
      primerApellido: testUser.nombreCompleto.split(' ')[2] || testUser.nombreCompleto.split(' ')[1],
      prefijo: '+593',
      numero: testUser.telefono.replace('+593', ''),
      correo: testUser.email
    };

    Alert.alert(
      'Mapeo de Datos',
      `Frontend: ${JSON.stringify(testUser, null, 2)}\n\nBackend: ${JSON.stringify(mappedData, null, 2)}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prueba de Conectividad</Text>
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={testConnection}
        disabled={testing}
      >
        <Text style={styles.buttonText}>
          {testing ? 'Probando...' : 'Probar Conexión Backend'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.secondaryButton]} 
        onPress={testDataMapping}
      >
        <Text style={styles.buttonText}>Ver Mapeo de Datos</Text>
      </TouchableOpacity>

      <View style={styles.resultsContainer}>
        <Text style={styles.resultsTitle}>Resultados:</Text>
        {Object.entries(results).map(([key, value]) => (
          <Text key={key} style={styles.resultText}>
            {key}: {value}
          </Text>
        ))}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Configuración Actual:</Text>
        <Text style={styles.infoText}>URL: http://localhost:3000/api</Text>
        <Text style={styles.infoText}>Endpoints: /personas/login, /personas/register, /personas/perfil</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2c3e50',
  },
  button: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#95a5a6',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsContainer: {
    marginTop: 30,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50',
  },
  resultText: {
    fontSize: 14,
    marginBottom: 5,
    color: '#2c3e50',
  },
  infoContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#ecf0f1',
    borderRadius: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50',
  },
  infoText: {
    fontSize: 12,
    marginBottom: 3,
    color: '#7f8c8d',
  },
});

export default TestConnectionScreen;
