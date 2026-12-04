import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator.js';
import { AuthProvider } from './src/contexts/AuthContext.js';
import { FeedbackProvider } from './src/contexts/FeedbackContext.js';
import { initDatabase } from './src/services/DbServices.js';
import ToastContainer from 'toastify-react-native';

// Aplica Poppins como fonte padrao em todo Text/TextInput.
// Mantemos o weight original via mapeamento; estilos com fontWeight herdam.
const baseTextProps = Text.defaultProps || {};
Text.defaultProps = {
  ...baseTextProps,
  style: [{ fontFamily: 'Poppins_400Regular' }, baseTextProps.style],
};

export default function App() {
  const [pronto, setPronto] = useState(false);
  const [erro, setErro] = useState(null);
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  useEffect(() => {
    initDatabase()
      .then(() => setPronto(true))
      .catch((e) => setErro(e.message || 'Erro ao iniciar banco.'));
  }, []);

  if (erro) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Erro: {erro}</Text>
      </View>
    );
  }

  if (!pronto || !fontsLoaded) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#5B1E82" />
        <Text style={styles.loadingText}>Preparando o Matrimonize...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <FeedbackProvider>
          <RootNavigator />
          <ToastContainer position="top" duration={3000} style={{ width: '90%' }} />
        </FeedbackProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8F9FA' },
  loadingText: { marginTop: 16, color: '#5B1E82', fontWeight: 'bold' },
  errorText: { color: '#FF5252', padding: 24, textAlign: 'center' },
});
