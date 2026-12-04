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

import { redefinirSenha } from '../services/AuthService.js';

export default function NewPasswordScreen({
  email,
  codigo,
  onVoltar,
  onSenhaRedefinida,
}) {
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleSalvar = async () => {
    setErro('');
    if (senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (senha !== confirmar) {
      setErro('As senhas nao conferem.');
      return;
    }
    setCarregando(true);
    const resultado = await redefinirSenha(email, codigo, senha);
    setCarregando(false);
    if (!resultado.success) {
      setErro(resultado.error || 'Nao foi possivel redefinir a senha.');
      return;
    }
    Alert.alert(
      'Senha alterada',
      'Voce ja pode fazer login com a nova senha.',
      [{ text: 'OK', onPress: () => onSenhaRedefinida && onSenhaRedefinida() }]
    );
  };

  return (
    <View style={styles.authContainer}>
      <StatusBar style="light" />
      <View style={styles.purpleHeader}>
        <Text style={styles.logoText}>Nova Senha</Text>
        <Text style={styles.tagline}>Defina sua nova senha</Text>
      </View>

      <View style={styles.cardAuth}>
        <Text style={styles.cardTitle}>Crie uma nova senha</Text>

        <TextInput
          style={styles.input}
          placeholder="Nova senha"
          secureTextEntry
          autoComplete="password-new"
          textContentType="newPassword"
          placeholderTextColor="#999"
          value={senha}
          onChangeText={setSenha}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirmar senha"
          secureTextEntry
          autoComplete="password-new"
          textContentType="newPassword"
          placeholderTextColor="#999"
          value={confirmar}
          onChangeText={setConfirmar}
        />

        {erro ? <Text style={styles.errorText}>{erro}</Text> : null}

        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={handleSalvar}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.btnText}>Salvar nova senha</Text>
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
  logoText: { color: '#FFF', fontSize: 30, fontWeight: 'bold', textAlign: 'center' },
  tagline: { color: '#E1BEE7', fontSize: 14, marginTop: 5, textAlign: 'center' },
  cardAuth: { backgroundColor: '#FFF', margin: 20, padding: 25, borderRadius: 25, elevation: 8, marginTop: -40 },
  cardTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 16 },
  input: { backgroundColor: '#F1F3F5', padding: 15, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: '#EEE' },
  errorText: { color: '#FF5252', marginBottom: 12, fontWeight: 'bold' },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  linkText: { textAlign: 'center', marginTop: 20, color: '#5B1E82', fontWeight: 'bold' },
});
