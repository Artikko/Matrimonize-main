import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../contexts/AuthContext.js';
import { useFeedback } from '../contexts/FeedbackContext.js';
import { emailValido } from '../utils/validators.js';
import { clearDemoData, seedDemoData } from '../services/DemoSeedService.js';

export default function LoginScreen({ onIrParaCadastro, onForgotPassword }) {
  const { login } = useAuth();
  const { mostrarMensagem } = useFeedback();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [toquesTitulo, setToquesTitulo] = useState(0);

  const handleLogin = async () => {
    if (!email.trim() || !senha) {
      mostrarMensagem('Preencha e-mail e senha.', 'error');
      return;
    }
    if (!emailValido(email)) {
      mostrarMensagem('E-mail invalido.', 'error');
      return;
    }
    setCarregando(true);
    const resultado = await login(email, senha);
    setCarregando(false);
    if (!resultado.success) {
      mostrarMensagem(resultado.error || 'Falha ao entrar.', 'error');
    }
  };

  const executarSeedDemo = async () => {
    setCarregando(true);
    try {
      const resultado = await seedDemoData();
      if (resultado.success) {
        mostrarMensagem('Dados de demonstracao preparados.', 'success');
        setEmail('org@matrimonize.com');
        setSenha('123456');
      } else {
        mostrarMensagem(resultado.error || 'Nao foi possivel preparar a demo.', 'error');
      }
    } catch (e) {
      mostrarMensagem('Nao foi possivel preparar a demo.', 'error');
    } finally {
      setCarregando(false);
    }
  };

  const limparSeedDemo = async () => {
    setCarregando(true);
    try {
      const resultado = await clearDemoData();
      if (resultado.success) {
        mostrarMensagem('Dados de demonstracao removidos.', 'success');
      } else {
        mostrarMensagem(resultado.error || 'Nao foi possivel limpar a demo.', 'error');
      }
    } catch (e) {
      mostrarMensagem('Nao foi possivel limpar a demo.', 'error');
    } finally {
      setCarregando(false);
    }
  };

  const handleLogoPress = () => {
    if (!__DEV__) return;
    const proximo = toquesTitulo + 1;
    if (proximo < 5) {
      setToquesTitulo(proximo);
      return;
    }
    setToquesTitulo(0);
    Alert.alert('Preparar dados de demonstracao?', 'Esta acao e manual e reversivel.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Limpar demo', style: 'destructive', onPress: limparSeedDemo },
      { text: 'Preparar demo', onPress: executarSeedDemo },
    ]);
  };
// ... (remove {erro ? <Text style={styles.errorText}>{erro}</Text> : null})

  return (
    <View style={styles.authContainer}>
      <StatusBar style="light" />
      <View style={styles.purpleHeader}>
        <TouchableOpacity activeOpacity={0.9} onPress={handleLogoPress}>
          <Text style={styles.logoText}>Matrimonize</Text>
        </TouchableOpacity>
        <Text style={styles.tagline}>Planeje seu casamento com facilidade</Text>
      </View>

      <View style={styles.cardAuth}>
        <Text style={styles.cardTitle}>Entrar</Text>

        <TextInput
          style={styles.input}
          placeholder="E-mail"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
          placeholderTextColor="#999"
          value={senha}
          onChangeText={setSenha}
          autoComplete="password"
          textContentType="password"
        />

        {/* Erro agora via Snackbar */}

        <TouchableOpacity onPress={onForgotPassword}>
          <Text style={styles.forgotText}>Esqueci minha senha</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnPrimary} onPress={handleLogin} disabled={carregando}>
          {carregando ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.btnText}>Entrar</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={onIrParaCadastro}>
          <Text style={styles.linkText}>Não tem conta? <Text style={styles.linkBold}>Criar conta</Text></Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  authContainer: { flex: 1, backgroundColor: '#F8F9FA' },
  purpleHeader: { backgroundColor: '#5B1E82', padding: 60, alignItems: 'center', borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  logoText: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  tagline: { color: '#E1BEE7', fontSize: 14, marginTop: 5 },
  cardAuth: { backgroundColor: '#FFF', margin: 20, padding: 25, borderRadius: 25, elevation: 8, marginTop: -40 },
  cardTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 20 },
  input: { backgroundColor: '#F1F3F5', padding: 15, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: '#EEE' },
  errorText: { color: '#FF5252', marginBottom: 12, fontWeight: 'bold' },
  forgotText: { textAlign: 'right', color: '#5B1E82', fontWeight: 'bold', marginBottom: 15 },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  linkText: { textAlign: 'center', marginTop: 20, color: '#666' },
  linkBold: { color: '#5B1E82', fontWeight: 'bold' },
});
