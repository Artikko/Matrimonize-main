import React, { useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { validarCodigo } from '../services/AuthService.js';

export default function CodeVerificationScreen({
  email,
  onVoltar,
  onCodigoValido,
}) {
  const [codigo, setCodigo] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleValidar = async () => {
    setErro('');
    if (codigo.trim().length !== 6) {
      setErro('Digite os 6 digitos do codigo.');
      return;
    }
    setCarregando(true);
    const resultado = await validarCodigo(email, codigo);
    setCarregando(false);
    if (!resultado.success) {
      setErro(resultado.error || 'Codigo invalido.');
      return;
    }
    onCodigoValido && onCodigoValido(codigo.trim());
  };

  return (
    <View style={styles.authContainer}>
      <StatusBar style="light" />
      <View style={styles.purpleHeader}>
        <Text style={styles.logoText}>Verificar Codigo</Text>
        <Text style={styles.tagline}>Enviamos um codigo de 6 digitos</Text>
      </View>

      <View style={styles.cardAuth}>
        <Text style={styles.cardTitle}>Digite o codigo</Text>
        <Text style={styles.description}>
          Codigo enviado para {email}. Ele expira em 15 minutos.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="000000"
          keyboardType="numeric"
          maxLength={6}
          placeholderTextColor="#999"
          value={codigo}
          onChangeText={(t) => setCodigo(t.replace(/\D/g, ''))}
        />

        {erro ? <Text style={styles.errorText}>{erro}</Text> : null}

        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={handleValidar}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.btnText}>Validar codigo</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={onVoltar}>
          <Text style={styles.linkText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  authContainer: { flex: 1, backgroundColor: '#F8F9FA' },
  purpleHeader: { backgroundColor: '#5B1E82', padding: 60, alignItems: 'center', borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  logoText: { color: '#FFF', fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  tagline: { color: '#E1BEE7', fontSize: 14, marginTop: 5, textAlign: 'center' },
  cardAuth: { backgroundColor: '#FFF', margin: 20, padding: 25, borderRadius: 25, elevation: 8, marginTop: -40 },
  cardTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  description: { color: '#666', lineHeight: 20, marginBottom: 20 },
  input: {
    backgroundColor: '#F1F3F5',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EEE',
    textAlign: 'center',
    fontSize: 22,
    letterSpacing: 8,
    fontWeight: 'bold',
  },
  errorText: { color: '#FF5252', marginBottom: 12, fontWeight: 'bold' },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  linkText: { textAlign: 'center', marginTop: 20, color: '#5B1E82', fontWeight: 'bold' },
});
