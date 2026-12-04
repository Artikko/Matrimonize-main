import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';

import {
  adicionarConvidado,
  atualizarConvidado,
  getConvidadoById,
} from '../services/GuestService.js';
import { mascararTelefone } from '../utils/masks.js';
import { Toast } from 'toastify-react-native';

const CATEGORIAS = [
  { valor: 'familia', rotulo: 'Família' },
  { valor: 'padrinho', rotulo: 'Padrinho' },
  { valor: 'madrinha', rotulo: 'Madrinha' },
  { valor: 'amigos', rotulo: 'Amigos' },
];

export default function AddGuestScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const eventoId = route.params?.eventoId;
  const convidadoId = route.params?.convidadoId;
  const ehEdicao = !!convidadoId;

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [categoria, setCategoria] = useState('familia');

  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [carregando, setCarregando] = useState(ehEdicao);

  useEffect(() => {
    if (!ehEdicao) return;
    let ativo = true;
    getConvidadoById(convidadoId)
      .then((c) => {
        if (!ativo || !c) return;
        setNome(c.nome || '');
        setTelefone(c.telefone ? mascararTelefone(c.telefone) : '');
        setCategoria(c.categoria || 'familia');
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [ehEdicao, convidadoId]);



  const salvar = async () => {
    setErro('');
    if (!nome.trim()) {
      Toast.error('Informe o nome do convidado.');
      return;
    }
    if (!ehEdicao && !eventoId) {
      Toast.error('Evento não encontrado.');
      return;
    }
    setSalvando(true);
    const result = ehEdicao
      ? await atualizarConvidado(convidadoId, { nome, telefone, categoria })
      : await adicionarConvidado({
          nome,
          telefone,
          categoria,
          eventoId,
          rsvp: 'Pendente',
        });
    setSalvando(false);
    if (!result.success) {
      Toast.error(result.error || 'Erro ao salvar.');
      return;
    }
    if (ehEdicao || !result.codigoConvite) {
      Toast.success('Convidado salvo com sucesso.');
      navigation.goBack();
      return;
    }

    await Clipboard.setStringAsync(result.codigoConvite);
    Toast.success(`Convite criado! Código ${result.codigoConvite} copiado.`);
    navigation.goBack();
    
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>
          {ehEdicao ? 'Editar Convidado' : 'Novo Convidado'}
        </Text>
      </View>

      {carregando ? (
        <View style={{ padding: 40, alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#7B6CF6" />
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            placeholder="Nome completo"
            placeholderTextColor="#999"
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>Telefone</Text>
          <TextInput
            style={styles.input}
            placeholder="(00) 00000-0000"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            maxLength={15}
            value={telefone}
            onChangeText={(t) => setTelefone(mascararTelefone(t))}
          />

          <Text style={styles.label}>Categoria</Text>
          <View style={styles.cardsRow}>
            {CATEGORIAS.map((c) => {
              const ativo = categoria === c.valor;
              return (
                <TouchableOpacity
                  key={c.valor}
                  style={[styles.catCard, ativo && styles.catCardAtivo]}
                  onPress={() => setCategoria(c.valor)}
                >
                  <Text style={[styles.catText, ativo && styles.catTextAtivo]}>
                    {c.rotulo}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.helperText}>
            A mesa será escolhida pelo convidado após vincular o convite.
          </Text>

          {erro ? <Text style={styles.errorText}>{erro}</Text> : null}

          <TouchableOpacity style={styles.btnPrimary} onPress={salvar} disabled={salvando}>
            {salvando ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.btnText}>
                {ehEdicao ? 'Salvar alterações' : 'Salvar convidado'}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  content: { flexGrow: 1 },
  header: { backgroundColor: '#5B1E82', paddingHorizontal: 25, paddingTop: 55, paddingBottom: 35, borderBottomLeftRadius: 35, borderBottomRightRadius: 35 },
  backText: { color: '#E1BEE7', fontWeight: 'bold', marginBottom: 12 },
  title: { color: '#FFF', fontSize: 30, fontWeight: 'bold' },
  card: { backgroundColor: '#FFF', margin: 20, padding: 25, borderRadius: 25, elevation: 5, marginTop: -20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#666', marginBottom: 8, marginTop: 10 },
  input: { backgroundColor: '#F1F3F5', padding: 15, borderRadius: 15, marginBottom: 12, borderWidth: 1, borderColor: '#EEE' },
  cardsRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 },
  catCard: { padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#DDD', width: '48%', alignItems: 'center', marginBottom: 8 },
  catCardAtivo: { backgroundColor: '#EEEAFE', borderColor: '#6451FF' },
  catCardDesabilitado: { opacity: 0.45 },
  catText: { color: '#666', fontWeight: 'bold' },
  catTextAtivo: { color: '#5B1E82' },
  helperText: { color: '#666', fontSize: 13, marginTop: 8, lineHeight: 18 },
  errorText: { color: '#FF5252', marginTop: 8, fontWeight: 'bold' },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 18 },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});
