import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { solicitarRecuperacao } from '../services/AuthService.js';

export default function ForgotPasswordScreen({ onVoltar, onCodigoEnviado }) {
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleEnviar = async () => {
    setErro('');
    if (!email.trim()) {
      setErro('Informe seu e-mail.');
      return;
    }
    setCarregando(true);
    const resultado = await solicitarRecuperacao(email);
    setCarregando(false);
    if (!resultado.success) {
      setErro(resultado.error || 'Nao foi possivel enviar o codigo.');
      return;
    }
    Alert.alert(
      'Codigo enviado',
      `Em producao, o codigo iria por e-mail.\n\nPara fins academicos, use: ${resultado.codigoMock}`,
      [
        {
          text: 'Continuar',
          onPress: () =>
            onCodigoEnviado && onCodigoEnviado(email.trim().toLowerCase()),
        },
      ]
    );
  };

  return (
    <View style={styles.authContainer}>
      <StatusBar style="light" />
      <View style={styles.purpleHeader}>
        <Text style={styles.logoText}>Recuperar Senha</Text>
        <Text style={styles.tagline}>Informe seu e-mail cadastrado</Text>
      </View>

      <View style={styles.cardAuth}>
        <Text style={styles.cardTitle}>Esqueci minha senha</Text>
        <Text style={styles.description}>
          Enviaremos um codigo de verificacao para o e-mail informado.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
        />

        {erro ? <Text style={styles.errorText}>{erro}</Text> : null}

        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={handleEnviar}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.btnText}>Enviar codigo</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={onVoltar}>
          <Text style={styles.linkText}>Voltar para o login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  authContainer: { flex: 1, backgroundColor: '#F8F9FA' },
  purpleHeader: { backgroundColor: '#5B1E82', padding: 60, alignItems: 'center', borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  logoText: { color: '#FFF', fontSize: 30, fontWeight: 'bold', textAlign: 'center' },
  tagline: { color: '#E1BEE7', fontSize: 14, marginTop: 5, textAlign: 'center' },
  cardAuth: { backgroundColor: '#FFF', margin: 20, padding: 25, borderRadius: 25, elevation: 8, marginTop: -40 },
  cardTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  description: { color: '#666', lineHeight: 20, marginBottom: 20 },
  input: { backgroundColor: '#F1F3F5', padding: 15, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: '#EEE' },
  errorText: { color: '#FF5252', marginBottom: 12, fontWeight: 'bold' },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  linkText: { textAlign: 'center', marginTop: 20, color: '#5B1E82', fontWeight: 'bold' },
});
