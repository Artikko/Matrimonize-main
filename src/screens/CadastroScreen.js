import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext.js';
import { useFeedback } from '../contexts/FeedbackContext.js';
import { emailValido } from '../utils/validators.js';

const TIPOS = [
  { valor: 'NOIVO', rotulo: 'Noivo' },
  { valor: 'NOIVA', rotulo: 'Noiva' },
  { valor: 'CONVIDADO', rotulo: 'Convidado' },
];

const PLANOS = [
  {
    valor: 'free',
    titulo: 'Gratuito',
    descricao: 'Até 50 convidados',
    preco: 'R$ 0,00',
    popular: false,
  },
  {
    valor: 'premium',
    titulo: 'Premium',
    descricao: 'Convidados ilimitados',
    preco: 'R$ 39,99 / mês',
    popular: true,
  },
];

export default function CadastroScreen({ onVoltar }) {
  const navigation = useNavigation();
  const { cadastrar } = useAuth();
  const { mostrarMensagem } = useFeedback();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [tipo, setTipo] = useState('NOIVO');
  const [plano, setPlano] = useState('free');
  const [codigoConvite, setCodigoConvite] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleCadastro = async () => {
    if (!nome.trim() || !email.trim() || !telefone.trim() || !senha || !confirmar) {
      mostrarMensagem('Preencha todos os campos.', 'error');
      return;
    }
    if (!emailValido(email)) {
      mostrarMensagem('E-mail invalido.', 'error');
      return;
    }
    const telefoneValido = /^\d{10,11}$/;

if (!telefoneValido.test(telefone.replace(/\D/g, ''))) {
  mostrarMensagem('Telefone inválido.', 'error');
  return;
}
    if (senha.length < 6) {
      mostrarMensagem('A senha deve ter pelo menos 6 caracteres.', 'error');
      return;
    }
    if (senha !== confirmar) {
      mostrarMensagem('As senhas não conferem.', 'error');
      return;
    }
    if (plano === 'premium' && tipo !== 'CONVIDADO') {
      navigation.navigate('Payment', {
        pendingRegistration: {
          nome: nome.trim(),
          email: email.trim().toLowerCase(),
          senha,
          tipo,
          plano,
          codigoConvite: tipo === 'CONVIDADO' ? codigoConvite : undefined,
        },
      });
      return;
    }

    setCarregando(true);
    const resultado = await cadastrar({
      nome,
      email,
      telefone, 
      senha,
      tipo,
      plano,
      codigoConvite: tipo === 'CONVIDADO' ? codigoConvite : undefined,
    });
    setCarregando(false);
    if (!resultado.success) {
      mostrarMensagem(resultado.error || 'Não foi possível criar a conta.', 'error');
    }
  };

  const ehConvidado = tipo === 'CONVIDADO';

  return (
    <ScrollView style={styles.authContainer}>
      <StatusBar style="light" />
      <View style={[styles.purpleHeader, { paddingBottom: 40 }]}>
        <Text style={styles.logoText}>Criar Conta</Text>
        <Text style={styles.tagline}>Comece a organizar seu sonho</Text>
      </View>

      <View style={[styles.cardAuth, { marginTop: -30 }]}>
        <Text style={styles.label}>Informações Pessoais</Text>
        <TextInput
          style={styles.input}
          placeholder="Nome completo"
          placeholderTextColor="#999"
          value={nome}
          onChangeText={setNome}
          autoComplete="name"
          textContentType="name"
        />
        <TextInput
          style={styles.input}
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          autoComplete="email"
          textContentType="emailAddress"
        />

        <TextInput
  style={styles.input}
  placeholder="Telefone"
  keyboardType="phone-pad"
  placeholderTextColor="#999"
  value={telefone}
  onChangeText={setTelefone}
/>

        <Text style={styles.label}>Segurança</Text>
        <TextInput
          style={styles.input}
          placeholder="Senha (mínimo 6 caracteres)"
          secureTextEntry
          placeholderTextColor="#999"
          value={senha}
          onChangeText={setSenha}
          autoComplete="password-new"
          textContentType="newPassword"
        />
        <TextInput
          style={styles.input}
          placeholder="Confirmar senha"
          secureTextEntry
          placeholderTextColor="#999"
          value={confirmar}
          onChangeText={setConfirmar}
          autoComplete="password-new"
          textContentType="newPassword"
        />

        <Text style={styles.label}>Seu perfil</Text>
        <View style={styles.cardsRow}>
          {TIPOS.map((t) => {
            const ativo = tipo === t.valor;
            return (
              <TouchableOpacity
                key={t.valor}
                style={[styles.tipoCard, ativo && styles.tipoCardAtivo]}
                onPress={() => {
                  setTipo(t.valor);
                  if (t.valor === 'CONVIDADO') {
                    setPlano('free');
                  }
                }}
              >
                <Text style={[styles.tipoText, ativo && styles.tipoTextAtivo]}>
                  {t.rotulo}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {ehConvidado ? (
          <>
            <Text style={styles.label}>Código do convite</Text>
            <Text style={styles.hint}>
              Os noivos te enviaram um código de 6 caracteres. Insira aqui para
              acessar o convite direto.
            </Text>
            <TextInput
              style={[styles.input, { letterSpacing: 4, fontWeight: 'bold' }]}
              placeholder="ABC123"
              autoCapitalize="characters"
              placeholderTextColor="#999"
              maxLength={6}
              value={codigoConvite}
              onChangeText={(t) =>
                setCodigoConvite(t.toUpperCase().replace(/[^A-Z0-9]/g, ''))
              }
            />
          </>
        ) : null}

        {!ehConvidado ? (
          <>
            <Text style={styles.label}>Plano</Text>
            {PLANOS.map((p) => {
              const ativo = plano === p.valor;
              return (
                <TouchableOpacity
                  key={p.valor}
                  style={[styles.planoCard, ativo && styles.planoCardAtivo]}
                  onPress={() => setPlano(p.valor)}
                >
                  <View style={styles.planoHeader}>
                    <Text style={[styles.planoTitulo, ativo && styles.planoTituloAtivo]}>
                      {p.titulo}
                    </Text>
                    <Text style={styles.planoPreco}>{p.preco}</Text>
                    {p.popular ? (
                      <View style={styles.badgePopular}>
                        <Text style={styles.badgeText}>Popular</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.planoDesc}>{p.descricao}</Text>
                </TouchableOpacity>
              );
            })}
          </>
        ) : null}

        {/* Erro via Snackbar */}

        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={handleCadastro}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.btnText}>Finalizar Cadastro</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={onVoltar}>
          <Text style={styles.linkText}>
            Já tem conta? <Text style={styles.linkBold}>Voltar ao Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  authContainer: { flex: 1, backgroundColor: '#F8F9FA' },
  purpleHeader: { backgroundColor: '#5B1E82', padding: 60, alignItems: 'center', borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  logoText: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  tagline: { color: '#E1BEE7', fontSize: 14, marginTop: 5 },
  cardAuth: { backgroundColor: '#FFF', margin: 20, padding: 25, borderRadius: 25, elevation: 8 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#666', marginBottom: 8, marginTop: 10 },
  input: { backgroundColor: '#F1F3F5', padding: 15, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: '#EEE' },
  cardsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  tipoCard: { padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#DDD', width: '32%', alignItems: 'center' },
  tipoCardAtivo: { backgroundColor: '#EEEAFE', borderColor: '#6451FF' },
  tipoText: { color: '#666', fontWeight: 'bold' },
  tipoTextAtivo: { color: '#5B1E82' },
  planoCard: { padding: 16, borderRadius: 14, borderWidth: 1, borderColor: '#DDD', marginBottom: 10 },
  planoCardAtivo: { backgroundColor: '#EEEAFE', borderColor: '#6451FF' },
  planoHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  planoTitulo: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  planoTituloAtivo: { color: '#5B1E82' },
  planoDesc: { color: '#666', marginTop: 4 },
  planoPreco: { color: '#7B6CF6', fontWeight: 'bold' },
  badgePopular: { backgroundColor: '#7B6CF6', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  badgeText: { color: '#FFF', fontSize: 11, fontWeight: 'bold' },
  errorText: { color: '#FF5252', marginTop: 8, marginBottom: 4, fontWeight: 'bold' },
  hint: { color: '#666', fontSize: 12, marginBottom: 8, lineHeight: 16 },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 15 },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  linkText: { textAlign: 'center', marginTop: 20, color: '#666' },
  linkBold: { color: '#5B1E82', fontWeight: 'bold' },
});
