import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import { useAuth } from '../contexts/AuthContext.js';
import { getEventoByUsuario } from '../services/EventService.js';
import {
  atualizarMesa,
  criarMesa,
  listarMesas,
  removerMesa,
  contarMesasComConvidados,
} from '../services/TableService.js';

export default function TablesScreen() {
  const { user } = useAuth();
  const navigation = useNavigation();
  const [evento, setEvento] = useState(null);
  const [mesas, setMesas] = useState([]);
  const [mesasComConvidados, setMesasComConvidados] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [mesaEditando, setMesaEditando] = useState(null);
  const [nome, setNome] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [tipo, setTipo] = useState('livre');
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [salvando, setSalvando] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    const ev = await getEventoByUsuario(user.id);
    setEvento(ev);
    if (ev) {
      const [lista, totalComConvidados] = await Promise.all([
        listarMesas(ev.id),
        contarMesasComConvidados(ev.id),
      ]);
      setMesas(lista);
      setMesasComConvidados(totalComConvidados);
    } else {
      setMesas([]);
      setMesasComConvidados(0);
    }
    setCarregando(false);
  }, [user.id]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const abrirNovaMesa = () => {
    setMesaEditando(null);
    setNome('');
    setCapacidade('');
    setTipo('livre');
    setErro('');
    setMensagem('');
    setModalVisivel(true);
  };

  const abrirEditarMesa = (mesa) => {
    setMesaEditando(mesa);
    setNome(mesa.nome || '');
    setCapacidade(String(mesa.capacidade || ''));
    setTipo(mesa.tipo || 'livre');
    setErro('');
    setMensagem('');
    setModalVisivel(true);
  };

  const salvarMesa = async () => {
    setErro('');
    if (!evento) {
      setErro('Evento não encontrado.');
      return;
    }
    setSalvando(true);
    const result = mesaEditando
      ? await atualizarMesa(mesaEditando.id, { nome, capacidade, tipo })
      : await criarMesa({ eventoId: evento.id, nome, capacidade, tipo });
    setSalvando(false);
    if (!result.success) {
      setErro(result.error || 'Erro ao salvar mesa.');
      return;
    }
    setModalVisivel(false);
    setMensagem(mesaEditando ? 'Mesa atualizada com sucesso.' : 'Mesa cadastrada com sucesso.');
    carregar();
  };

  const confirmarRemocao = (mesa) => {
    Alert.alert(
      'Remover mesa',
      `Deseja remover "${mesa.nome}"? A remoção só é permitida se não houver convidados vinculados.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            const result = await removerMesa(mesa.id);
            if (!result.success) {
              Alert.alert('Não foi possível remover', result.error);
              return;
            }
            setMensagem('Mesa removida com sucesso.');
            carregar();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Mesas</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{mesasComConvidados}</Text>
          <Text style={styles.summaryLabel}>mesas com convidados</Text>
        </View>
        {mensagem ? <Text style={styles.successText}>{mensagem}</Text> : null}

        {carregando ? (
          <ActivityIndicator color="#5B1E82" style={{ marginTop: 20 }} />
        ) : !evento ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Cadastre primeiro um evento na tela de Início.</Text>
          </View>
        ) : mesas.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Nenhuma mesa cadastrada ainda.</Text>
          </View>
        ) : (
          mesas.map((mesa) => (
            <View key={mesa.id} style={styles.tableCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.tableTitle}>
                  {mesa.nome} — {mesa.ocupacao}/{mesa.capacidade} lugares
                </Text>
                <Text style={styles.tableSub}>
                  {mesa.ocupacao > 0
                    ? `${mesa.ocupacao} convidado(s) vinculado(s)`
                    : 'Sem convidados vinculados'}
                </Text>
                <Text style={styles.tableType}>
                  Público: {ROTULOS_TIPO[mesa.tipo] || ROTULOS_TIPO.livre}
                </Text>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.actionBtn}
                  onPress={() => abrirEditarMesa(mesa)}
                >
                  <Text style={styles.actionText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionBtn, styles.deleteBtn]}
                  onPress={() => confirmarRemocao(mesa)}
                >
                  <Text style={[styles.actionText, styles.deleteText]}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={abrirNovaMesa}
          disabled={!evento}
        >
          <Text style={styles.btnText}>Cadastrar mesa</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={modalVisivel}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {mesaEditando ? 'Editar mesa' : 'Nova mesa'}
            </Text>
            <Text style={styles.label}>Número ou nome</Text>
            <TextInput
              style={styles.input}
              placeholder="Mesa 1"
              placeholderTextColor="#999"
              value={nome}
              onChangeText={setNome}
            />
            <Text style={styles.label}>Capacidade</Text>
            <TextInput
              style={styles.input}
              placeholder="10"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={capacidade}
              onChangeText={setCapacidade}
            />
            <Text style={styles.label}>Público da mesa</Text>
            <View style={styles.typeGrid}>
              {TIPOS_MESA.map((opcao) => {
                const ativo = tipo === opcao.valor;
                return (
                  <TouchableOpacity
                    key={opcao.valor}
                    style={[styles.typeBtn, ativo && styles.typeBtnActive]}
                    onPress={() => setTipo(opcao.valor)}
                  >
                    <Text style={[styles.typeText, ativo && styles.typeTextActive]}>
                      {opcao.rotulo}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {erro ? <Text style={styles.errorText}>{erro}</Text> : null}
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.btnSecondary}
                onPress={() => setModalVisivel(false)}
              >
                <Text style={styles.btnSecondaryText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btnPrimary, { flex: 1, marginTop: 0 }]}
                onPress={salvarMesa}
                disabled={salvando}
              >
                {salvando ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.btnText}>Salvar</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const TIPOS_MESA = [
  { valor: 'livre', rotulo: 'Livre' },
  { valor: 'familia', rotulo: 'Família' },
  { valor: 'amigos', rotulo: 'Amigos' },
  { valor: 'padrinhos', rotulo: 'Padrinhos/Madrinhas' },
];

const ROTULOS_TIPO = TIPOS_MESA.reduce((acc, item) => {
  acc[item.valor] = item.rotulo;
  return acc;
}, {});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  header: {
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 18,
    backgroundColor: '#5B1E82',
  },
  backText: { color: '#E1BEE7', fontWeight: 'bold', marginBottom: 10 },
  title: { color: '#FFF', fontSize: 30, fontWeight: 'bold' },
  content: { padding: 20 },
  summaryCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
  },
  summaryValue: { color: '#5B1E82', fontSize: 38, fontWeight: 'bold' },
  summaryLabel: { color: '#666', marginTop: 4 },
  emptyCard: {
    backgroundColor: '#FFF',
    padding: 24,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 1,
  },
  emptyText: { color: '#666', textAlign: 'center' },
  successText: {
    color: '#2E7D32',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  tableCard: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  tableTitle: { color: '#333', fontSize: 17, fontWeight: 'bold' },
  tableSub: { color: '#666', marginTop: 4 },
  tableType: { color: '#5B1E82', marginTop: 4, fontWeight: 'bold' },
  actions: { flexDirection: 'row', gap: 8, marginTop: 12 },
  actionBtn: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  deleteBtn: { borderColor: '#FFCDD2' },
  actionText: { color: '#5B1E82', fontWeight: 'bold' },
  deleteText: { color: '#C62828' },
  btnPrimary: {
    backgroundColor: '#7B6CF6',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 12,
  },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 14 },
  label: { color: '#666', fontWeight: 'bold', marginBottom: 8 },
  input: {
    backgroundColor: '#F1F3F5',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  errorText: { color: '#FF5252', marginBottom: 8, fontWeight: 'bold' },
  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  typeBtn: {
    width: '48%',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  typeBtnActive: { backgroundColor: '#EEEAFE', borderColor: '#6451FF' },
  typeText: { color: '#666', fontWeight: 'bold', textAlign: 'center' },
  typeTextActive: { color: '#5B1E82' },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  btnSecondary: {
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  btnSecondaryText: { color: '#666', fontWeight: 'bold' },
});
