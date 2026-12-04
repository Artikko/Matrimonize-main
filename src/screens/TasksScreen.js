import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import { useAuth } from '../contexts/AuthContext.js';
import { getEventoByUsuario } from '../services/EventService.js';
import {
  adicionarTarefa,
  alternarConcluida,
  listarTarefas,
  removerTarefa,
} from '../services/TaskService.js';
import { mascararData } from '../utils/masks.js';
import styles from './TasksScreen.styles.js';

function parsePrazo(valor) {
  if (!valor) return null;
  const m = String(valor).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return null;
  const [, dia, mes, ano] = m;
  return new Date(Number(ano), Number(mes) - 1, Number(dia));
}

function prazoAtrasado(prazo) {
  const d = parsePrazo(prazo);
  if (!d) return false;
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  return d.getTime() < hoje.getTime();
}

export default function TasksScreen() {
  const { user } = useAuth();
  const [eventoId, setEventoId] = useState(null);
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const [novoTitulo, setNovoTitulo] = useState('');
  const [novoPrazo, setNovoPrazo] = useState('');
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    const ev = await getEventoByUsuario(user.id);
    if (!ev) {
      setEventoId(null);
      setTarefas([]);
      setCarregando(false);
      return;
    }
    setEventoId(ev.id);
    const lista = await listarTarefas(ev.id);
    setTarefas(lista || []);
    setCarregando(false);
  }, [user.id]);

  useFocusEffect(
    useCallback(() => {
      recarregar();
    }, [recarregar])
  );

  const handleAdicionar = async () => {
    if (salvando) return;
    setErro('');
    if (!novoTitulo.trim()) {
      setErro('Digite o que precisa ser feito.');
      return;
    }
    if (!eventoId) {
      setErro('Cadastre o evento antes de criar tarefas.');
      return;
    }
    if (novoPrazo && !parsePrazo(novoPrazo)) {
      setErro('Prazo invalido. Use DD/MM/AAAA.');
      return;
    }
    setSalvando(true);
    const resultado = await adicionarTarefa({
      titulo: novoTitulo,
      prazo: novoPrazo || null,
      eventoId,
    });
    setSalvando(false);
    if (!resultado.success) {
      setErro(resultado.error || 'Nao foi possivel salvar.');
      return;
    }
    setNovoTitulo('');
    setNovoPrazo('');
    recarregar();
  };

  const handleAlternar = async (tarefa) => {
    await alternarConcluida(tarefa.id);
    recarregar();
  };

  const handleRemover = async (tarefa) => {
    Alert.alert(
      'Remover tarefa',
      `Deseja remover esta tarefa? "${tarefa.titulo}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
          await removerTarefa(tarefa.id);
          recarregar();
          }
        },
      ]
    );
  };

  const totalPendentes = tarefas.filter((t) => !t.concluida).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tarefas</Text>
        <Text style={styles.subtitle}>
          {totalPendentes > 0
            ? `${totalPendentes} pendente${totalPendentes > 1 ? 's' : ''}`
            : 'Tudo em dia!'}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {carregando ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#5B1E82" />
          </View>
        ) : !eventoId ? (
          <View style={styles.emptyCard}>
            <Ionicons name="calendar-outline" size={36} color="#5B1E82" />
            <Text style={styles.emptyTitle}>Sem evento ativo</Text>
            <Text style={styles.emptyText}>
              Cadastre seu evento no Início para criar tarefas.
            </Text>
          </View>
        ) : tarefas.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="sparkles-outline" size={36} color="#5B1E82" />
            <Text style={styles.emptyTitle}>Comece pela primeira tarefa</Text>
            <Text style={styles.emptyText}>
              Adicione abaixo o que precisa ser feito antes do Grande Dia.
            </Text>
          </View>
        ) : (
          tarefas.map((t) => {
            const concluida = !!t.concluida;
            const atrasada = !concluida && prazoAtrasado(t.prazo);
            return (
              <View key={t.id} style={styles.taskItem}>
                <TouchableOpacity
                  style={[styles.checkbox, concluida && styles.checkboxOn]}
                  onPress={() => handleAlternar(t)}
                >
                  {concluida ? (
                    <Ionicons name="checkmark" size={16} color="#FFF" />
                  ) : null}
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                  <Text
                    style={[styles.taskTitle, concluida && styles.taskTitleDone]}
                  >
                    {t.titulo}
                  </Text>
                  {t.prazo ? (
                    <Text
                      style={[styles.taskPrazo, atrasada && styles.taskPrazoAtrasado]}
                    >
                      {atrasada ? 'Atrasada · ' : 'Prazo · '}
                      {t.prazo}
                    </Text>
                  ) : null}
                </View>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => handleRemover(t)}
                >
                  <Ionicons name="trash-outline" size={20} color="#999" />
                </TouchableOpacity>
              </View>
            );
          })
        )}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.composer}>
          <View style={styles.composerRow}>
            <TextInput
              style={styles.inputTitulo}
              placeholder="Nova tarefa"
              placeholderTextColor="#999"
              value={novoTitulo}
              onChangeText={setNovoTitulo}
            />
            <TextInput
              style={styles.inputPrazo}
              placeholder="DD/MM/AAAA"
              placeholderTextColor="#999"
              keyboardType="numeric"
              maxLength={10}
              value={novoPrazo}
              onChangeText={(t) => setNovoPrazo(mascararData(t))}
            />
            <TouchableOpacity
              style={styles.addBtn}
              onPress={handleAdicionar}
              disabled={salvando}
            >
              <Text style={styles.addBtnText}>+</Text>
            </TouchableOpacity>
          </View>
          {erro ? <Text style={styles.errorText}>{erro}</Text> : null}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
