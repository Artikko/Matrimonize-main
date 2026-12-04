import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../contexts/AuthContext.js';
import { getEventoByUsuario } from '../services/EventService.js';
import {
  listarDespesas,
  totaisDespesa,
  adicionarDespesa,
  atualizarDespesa,
  removerDespesa,
} from '../services/ExpenseService.js';
import { mascararData } from '../utils/masks.js';
import { calcularAlertaOrcamento } from '../utils/budgetRules.js';

function formatarMoeda(valor) {
  return `R$ ${(valor || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
}

const ESTADO_FORM_INICIAL = {
  id: null,
  descricao: '',
  categoria: '',
  valorPrevisto: '',
  valorPago: '',
  data: '',
};

export default function BudgetScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [evento, setEvento] = useState(null);
  const [despesas, setDespesas] = useState([]);
  const [totais, setTotais] = useState({ totalPrevisto: 0, totalPago: 0 });
  const [carregando, setCarregando] = useState(true);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [form, setForm] = useState(ESTADO_FORM_INICIAL);
  const [erro, setErro] = useState('');

  const carregar = useCallback(async () => {
    setCarregando(true);
    const ev = await getEventoByUsuario(user.id);
    setEvento(ev);
    if (ev) {
      const lista = await listarDespesas(ev.id);
      setDespesas(lista);
      const t = await totaisDespesa(ev.id);
      setTotais(t);
    }
    setCarregando(false);
  }, [user.id]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const abrirNovo = () => {
    setForm(ESTADO_FORM_INICIAL);
    setErro('');
    setModalVisivel(true);
  };

  const abrirEdicao = (despesa) => {
    setForm({
      id: despesa.id,
      descricao: despesa.descricao,
      categoria: despesa.categoria || '',
      valorPrevisto: String(despesa.valorPrevisto || ''),
      valorPago: String(despesa.valorPago || ''),
      data: despesa.data || '',
    });
    setErro('');
    setModalVisivel(true);
  };

  const salvar = async () => {
    setErro('');
    if (!form.descricao.trim()) {
      setErro('Informe a descrição.');
      return;
    }
    if (!evento) {
      setErro('Evento não encontrado.');
      return;
    }
    if (form.id) {
      await atualizarDespesa(form.id, {
        descricao: form.descricao,
        valorPrevisto: form.valorPrevisto,
        valorPago: form.valorPago,
        categoria: form.categoria,
        data: form.data,
      });
    } else {
      await adicionarDespesa({
        descricao: form.descricao,
        valorPrevisto: form.valorPrevisto,
        valorPago: form.valorPago,
        categoria: form.categoria,
        data: form.data,
        eventoId: evento.id,
      });
    }
    setModalVisivel(false);
    carregar();
  };

  const confirmarExclusao = (despesa) => {
    Alert.alert('Excluir despesa', `Remover "${despesa.descricao}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await removerDespesa(despesa.id);
          carregar();
        },
      },
    ]);
  };

  const orcamentoTotal = evento?.orcamentoTotal || 0;
  const { percentualGasto, mensagemAlerta, corAlerta } = calcularAlertaOrcamento(
    totais.totalPago,
    orcamentoTotal
  );
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Orçamento</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.mainCard}>
  <Text style={styles.label}>Gasto atual</Text>
  <Text style={styles.total}>{formatarMoeda(totais.totalPago)}</Text>

  <Text style={styles.limit}>
    Meta total: {formatarMoeda(orcamentoTotal)} ({percentualGasto}%)
  </Text>

  <Text style={styles.limit}>
    Previsto: {formatarMoeda(totais.totalPrevisto)}
  </Text>

  {mensagemAlerta ? (
    <View
      style={{
        backgroundColor: `${corAlerta}20`,
        borderWidth: 1,
        borderColor: corAlerta,
        padding: 12,
        borderRadius: 12,
        marginTop: 14,
        width: '100%',
      }}
    >
      <Text
        style={{
          color: corAlerta,
          fontWeight: 'bold',
          textAlign: 'center',
        }}
      >
        {mensagemAlerta}
      </Text>
    </View>
  ) : null}

</View>
        {carregando ? (
          <ActivityIndicator color="#5B1E82" style={{ marginTop: 16 }} />
        ) : !evento ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Cadastre um evento na tela de Início.</Text>
          </View>
        ) : despesas.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Nenhuma despesa cadastrada.</Text>
          </View>
        ) : (
          despesas.map((d) => (
            <TouchableOpacity
              key={d.id}
              style={styles.itemCard}
              onPress={() => abrirEdicao(d)}
              onLongPress={() => confirmarExclusao(d)}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{d.descricao}</Text>
                {d.categoria ? <Text style={styles.itemCat}>{d.categoria}</Text> : null}
                <Text style={styles.itemPrev}>
                  Previsto: {formatarMoeda(d.valorPrevisto)}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
  <Text style={styles.itemValue}>
    {formatarMoeda(d.valorPago)}
  </Text>

  <View style={{ flexDirection: 'row', marginTop: 6 }}>
    <TouchableOpacity
      onPress={() => confirmarExclusao(d)}
      style={styles.deleteButton}
    >
      <Ionicons name="trash-outline" size={20} color="#FF5252" />
    </TouchableOpacity>

    <Ionicons
      name="chevron-forward"
      size={18}
      color="#999"
      style={{ marginLeft: 10 }}
    />
  </View>
</View>
            </TouchableOpacity>
          ))
        )}

        <TouchableOpacity style={styles.btnPrimary} onPress={abrirNovo} disabled={!evento}>
          <Text style={styles.btnText}>Adicionar despesa</Text>
        </TouchableOpacity>
        {evento ? (
          <TouchableOpacity
            style={styles.btnSecondary}
            onPress={() => navigation.navigate('Relatorio')}
          >
            <Text style={styles.btnSecondaryText}>Ver relatório financeiro</Text>
          </TouchableOpacity>
        ) : null}
        {despesas.length > 0 ? (
          <Text style={styles.dica}>Dica: toque para editar, segure para excluir.</Text>
        ) : null}
      </ScrollView>

      <Modal
        visible={modalVisivel}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{form.id ? 'Editar despesa' : 'Nova despesa'}</Text>
            <TextInput
              style={styles.input}
              placeholder="Descrição"
              placeholderTextColor="#999"
              value={form.descricao}
              onChangeText={(t) => setForm({ ...form, descricao: t })}
            />
            <TextInput
              style={styles.input}
              placeholder="Categoria"
              placeholderTextColor="#999"
              value={form.categoria}
              onChangeText={(t) => setForm({ ...form, categoria: t })}
            />
            <TextInput
              style={styles.input}
              placeholder="Valor previsto"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={form.valorPrevisto}
              onChangeText={(t) => setForm({ ...form, valorPrevisto: t })}
            />
            <TextInput
              style={styles.input}
              placeholder="Valor pago"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={form.valorPago}
              onChangeText={(t) => setForm({ ...form, valorPago: t })}
            />
            <TextInput
              style={styles.input}
              placeholder="Data (DD/MM/AAAA)"
              placeholderTextColor="#999"
              keyboardType="numeric"
              maxLength={10}
              value={form.data}
              onChangeText={(t) => setForm({ ...form, data: mascararData(t) })}
            />
            {erro ? <Text style={styles.errorText}>{erro}</Text> : null}
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.btnSecondary}
                onPress={() => setModalVisivel(false)}
              >
                <Text style={styles.btnSecondaryText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btnPrimary, { flex: 1 }]} onPress={salvar}>
                <Text style={styles.btnText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  header: { backgroundColor: '#5B1E82', paddingHorizontal: 25, paddingTop: 55, paddingBottom: 35, borderBottomLeftRadius: 35, borderBottomRightRadius: 35 },
  title: { color: '#FFF', fontSize: 30, fontWeight: 'bold' },
  content: { padding: 20 },
  mainCard: { backgroundColor: '#FFF', borderRadius: 25, padding: 28, alignItems: 'center', marginBottom: 18, elevation: 4 },
  label: { color: '#666', fontWeight: 'bold' },
  total: { color: '#5B1E82', fontSize: 36, fontWeight: 'bold', marginTop: 8 },
  limit: { color: '#999', marginTop: 6 },
  itemCard: { backgroundColor: '#FFF', borderRadius: 18, padding: 18, marginBottom: 12, elevation: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemName: { color: '#333', fontWeight: 'bold', fontSize: 16 },
  itemCat: { color: '#999', fontSize: 12, marginTop: 2 },
  itemPrev: { color: '#666', fontSize: 12, marginTop: 4 },
  itemValue: { color: '#5B1E82', fontWeight: 'bold', fontSize: 16 },
  emptyCard: { backgroundColor: '#FFF', padding: 24, borderRadius: 18, alignItems: 'center', marginBottom: 16, elevation: 1 },
  emptyText: { color: '#666' },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 4 },
  btnSecondary: { borderWidth: 1, borderColor: '#7B6CF6', padding: 16, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  btnSecondaryText: { color: '#7B6CF6', fontWeight: 'bold', fontSize: 15 },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  dica: { color: '#999', fontSize: 12, textAlign: 'center', marginTop: 10 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 24 },
  modalCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 16 },
  input: { backgroundColor: '#F1F3F5', padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#EEE' },
  errorText: { color: '#FF5252', marginBottom: 8, fontWeight: 'bold' },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  btnSecondary: { padding: 16, borderRadius: 15, alignItems: 'center', flex: 1, borderWidth: 1, borderColor: '#DDD' },
  btnSecondaryText: { color: '#666', fontWeight: 'bold' },deleteButton: {
  padding: 4,
},
});
