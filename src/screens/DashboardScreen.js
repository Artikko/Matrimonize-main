// src/screens/DashboardScreen.js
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
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../contexts/AuthContext.js';
import {
  atualizarEvento,
  criarEvento,
  getEventoByUsuario,
} from '../services/EventService.js';
import { contarConvidados } from '../services/GuestService.js';
import { totaisDespesa } from '../services/ExpenseService.js';
import { contarTarefas, listarTarefas } from '../services/TaskService.js';
import { contarNaoLidas } from '../services/NotificationService.js';
import { useFeedback } from '../contexts/FeedbackContext.js';
import { mascararData } from '../utils/masks.js';

function parseDataEvento(valor) {
  if (!valor) return null;
  const txt = String(valor).trim();
  const br = txt.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (br) {
    const [, dia, mes, ano] = br;
    return new Date(Number(ano), Number(mes) - 1, Number(dia));
  }
  const iso = txt.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    const [, ano, mes, dia] = iso;
    return new Date(Number(ano), Number(mes) - 1, Number(dia));
  }
  const fallback = new Date(txt);
  return isNaN(fallback.getTime()) ? null : fallback;
}

function diasAteEvento(dataEvento) {
  const alvo = parseDataEvento(dataEvento);
  if (!alvo) return null;
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  alvo.setHours(0, 0, 0, 0);
  const diff = Math.ceil((alvo.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

function formatarMoeda(valor) {
  return `R$ ${(valor || 0).toLocaleString('pt-BR', { minimumFractionDigits: 0 })}`;
}

export default function DashboardScreen() {
  const { user, logout } = useAuth();
  const { mostrarMensagem } = useFeedback();
  const navigation = useNavigation();
  const [evento, setEvento] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [contadores, setContadores] = useState({ total: 0, confirmados: 0, pendentes: 0 });
  const [totais, setTotais] = useState({ totalPrevisto: 0, totalPago: 0 });
  const [tarefasContadores, setTarefasContadores] = useState({ total: 0, pendentes: 0 });
  const [proximasTarefas, setProximasTarefas] = useState([]);
  const [tarefasAtrasadas, setTarefasAtrasadas] = useState(0);
  const [notifNaoLidas, setNotifNaoLidas] = useState(0);
  const [modalEventoVisivel, setModalEventoVisivel] = useState(false);
  const [editandoEvento, setEditandoEvento] = useState(false);
  const [nomeEvento, setNomeEvento] = useState('');
  const [dataEvento, setDataEvento] = useState('');
  const [orcamentoEvento, setOrcamentoEvento] = useState('');
  const [erroEvento, setErroEvento] = useState('');

  const ehNoivo = user?.tipo === 'NOIVO' || user?.tipo === 'NOIVA';

  const carregarDados = useCallback(async () => {
    setCarregando(true);
    const [ev, nlidas] = await Promise.all([
      getEventoByUsuario(user.id),
      contarNaoLidas(user.id),
    ]);
    setEvento(ev);
    setNotifNaoLidas(nlidas);
    if (ev) {
      const c = await contarConvidados(ev.id);
      setContadores(c);
      const t = await totaisDespesa(ev.id);
      setTotais(t);
      const tt = await contarTarefas(ev.id);
      setTarefasContadores(tt);

      try {
        const listaTarefas = await listarTarefas(ev.id);
        if (Array.isArray(listaTarefas)) {
          const hoje = new Date();
          hoje.setHours(0, 0, 0, 0); 
          
          const atrasadas = listaTarefas.filter(t => {
            const concluida = t.concluida === 1 || t.concluida === true;
            if (concluida || !t.prazo) return false;
            const dataPrazo = parseDataEvento(t.prazo);
            return dataPrazo && dataPrazo < hoje;
          }).length;
          setTarefasAtrasadas(atrasadas);

          const pendentesOrdenadas = listaTarefas
            .filter(tarefa => !tarefa.concluida && tarefa.concluida !== 1)
            .sort((a, b) => {
              if (!a.prazo) return 1;
              if (!b.prazo) return -1;
              return parseDataEvento(a.prazo) - parseDataEvento(b.prazo);
            })
            .slice(0, 3);
          setProximasTarefas(pendentesOrdenadas);
        }
      } catch (err) {
        console.log("Erro ao processar tarefas:", err);
      }
    }
    setCarregando(false);
  }, [user.id]);

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [carregarDados])
  );

  const abrirNovoEvento = () => {
    setEditandoEvento(false);
    setNomeEvento('');
    setDataEvento('');
    setOrcamentoEvento('');
    setErroEvento('');
    setModalEventoVisivel(true);
  };

  const abrirEditarEvento = () => {
    if (!evento) return;
    setEditandoEvento(true);
    setNomeEvento(evento.nome || '');
    setDataEvento(evento.data || '');
    setOrcamentoEvento(
      evento.orcamentoTotal ? String(evento.orcamentoTotal) : ''
    );
    setErroEvento('');
    setModalEventoVisivel(true);
  };

  const salvarEvento = async () => {
    setErroEvento('');
    if (!nomeEvento.trim()) {
      setErroEvento('Informe o nome do evento.');
      return;
    }
    let result;
    if (editandoEvento && evento) {
      result = await atualizarEvento(evento.id, {
        nome: nomeEvento,
        data: dataEvento || null,
        orcamentoTotal: orcamentoEvento,
      });
    } else {
      result = await criarEvento({
        nome: nomeEvento,
        data: dataEvento || null,
        orcamentoTotal: orcamentoEvento,
        usuarioId: user.id,
      });
    }
    if (result.success) {
      setModalEventoVisivel(false);
      setNomeEvento('');
      setDataEvento('');
      setOrcamentoEvento('');
      setEditandoEvento(false);
      carregarDados();
      mostrarMensagem(editandoEvento ? 'Evento atualizado!' : 'Evento criado com sucesso!', 'success');
    } else {
      setErroEvento(result.error || 'Erro ao salvar evento.');
    }
  };

  const dias = diasAteEvento(evento?.data);
  const orcamentoTotal = evento?.orcamentoTotal || 0;
  const percentualGasto = orcamentoTotal
    ? Math.min(100, Math.round((totais.totalPago / orcamentoTotal) * 100))
    : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.welcomeSection}>
        <View style={styles.welcomeRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.welcomeText}>Olá, {user?.nome?.split(' ')[0] || 'casal'}!</Text>
            {dias !== null ? (
              <Text style={styles.countdown}>
                {dias > 0
                  ? `Faltam ${dias} dias para o Grande Dia`
                  : dias === 0
                  ? 'É hoje!'
                  : 'Evento já realizado'}
              </Text>
            ) : (
              <Text style={styles.countdown}>Cadastre a data do evento</Text>
            )}
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => navigation.navigate('Notifications')}
            >
              <Ionicons name="notifications-outline" size={30} color="#5B1E82" />
              {notifNaoLidas > 0 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{notifNaoLidas > 9 ? '9+' : notifNaoLidas}</Text>
                </View>
              ) : null}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.contaBtn}
              onPress={() => navigation.navigate('Account')}
            >
              <Ionicons name="person-circle-outline" size={36} color="#5B1E82" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {carregando ? (
          <ActivityIndicator color="#5B1E82" style={{ marginTop: 24 }} />
        ) : !evento && ehNoivo ? (
          <View style={styles.ctaCard}>
            <Ionicons name="heart-outline" size={48} color="#5B1E82" />
            <Text style={styles.ctaTitle}>Cadastre seu evento</Text>
            <Text style={styles.ctaSubtitle}>
              Comece definindo o nome, a data e o orçamento total do casamento.
            </Text>
            <TouchableOpacity
              style={styles.btnPrimary}
              onPress={abrirNovoEvento}
            >
              <Text style={styles.btnText}>Cadastrar evento</Text>
            </TouchableOpacity>
          </View>
        ) : !evento ? (
          <View style={styles.ctaCard}>
            <Ionicons name="information-circle-outline" size={48} color="#5B1E82" />
            <Text style={styles.ctaTitle}>Aguardando convite</Text>
            <Text style={styles.ctaSubtitle}>
              Você ainda não foi vinculado a nenhum evento.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.mainCard}>
              <View style={styles.progressCircle}>
                <Text style={styles.mainValue}>{formatarMoeda(totais.totalPago)}</Text>
                <Text style={styles.subValue}>{formatarMoeda(orcamentoTotal)}</Text>
              </View>
              <Text style={styles.cardInfoText}>
                {percentualGasto}% do orçamento utilizado
              </Text>
            </View>

            <View style={styles.row}>
              <View style={styles.smallCard}>
                <Text style={styles.smallCardValue}>{contadores.total}</Text>
                <Text style={styles.smallCardLabel}>Convidados</Text>
                <Text style={styles.smallSub}>
                  {contadores.confirmados} confirmados · {contadores.pendentes} pendentes
                </Text>
              </View>
              <View style={styles.smallCard}>
                <Text style={styles.smallCardValue}>{tarefasContadores.total}</Text>
                <Text style={styles.smallCardLabel}>Tarefas</Text>
                {tarefasAtrasadas > 0 ? (
                  <View style={styles.atrasadaBadge}>
                    <Ionicons name="alert-circle" size={14} color="#FF5252" />
                    <Text style={styles.atrasadaText}>{tarefasAtrasadas} atrasada{tarefasAtrasadas > 1 ? 's' : ''}</Text>
                  </View>
                ) : (
                  <Text style={styles.smallSub}>
                    {tarefasContadores.pendentes} pendente
                    {tarefasContadores.pendentes === 1 ? '' : 's'}
                  </Text>
                )}
              </View>
            </View>

            <View style={styles.tasksSection}>
              <Text style={styles.sectionTitle}>Próximas Tarefas</Text>
              {proximasTarefas.length === 0 ? (
                <View style={styles.emptyTasksCard}>
                  <Text style={styles.emptyTasksText}>Nenhuma tarefa pendente! 🎉</Text>
                </View>
              ) : (
                proximasTarefas.map((tarefa) => (
                  <View key={tarefa.id} style={styles.taskDashboardCard}>
                    <View style={styles.taskCardLeft}>
                      <Ionicons name="time-outline" size={20} color="#7B6CF6" />
                      <Text style={styles.taskDashboardTitle} numberOfLines={1}>
                        {tarefa.titulo}
                      </Text>
                    </View>
                    {tarefa.prazo ? (
                      <Text style={styles.taskDashboardDate}>{tarefa.prazo}</Text>
                    ) : (
                      <Text style={styles.taskDashboardDateNo}>Sem prazo</Text>
                    )}
                  </View>
                ))
              )}
            </View>

            {contadores.confirmados > 0 && orcamentoTotal > 0 ? (
              <View style={styles.perPersonCard}>
                <Text style={styles.perPersonLabel}>
                  Custo estimado por pessoa
                </Text>
                <Text style={styles.perPersonValue}>
                  {formatarMoeda(orcamentoTotal / contadores.confirmados)}
                </Text>
                <Text style={styles.perPersonSub}>
                  considerando {contadores.confirmados} confirmado
                  {contadores.confirmados === 1 ? '' : 's'}
                </Text>
              </View>
            ) : null}

            {/* Painel Visual */}
            <TouchableOpacity
              style={styles.panelCard}
              onPress={() => navigation.navigate('WeddingPanel')}
            >
              <Ionicons name="color-palette-outline" size={28} color="#5B1E82" />
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={styles.panelTitle}>Painel Visual</Text>
                <Text style={styles.panelSub}>
                  Defina paleta de cores e guia de traje para os convidados
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={22} color="#999" />
            </TouchableOpacity>

            {/* Gerenciar Presentes (Card condicional adicionado para os Noivos) */}
            {ehNoivo ? (
              <TouchableOpacity
                style={styles.panelCard}
                onPress={() => navigation.navigate('AdminGifts')}
              >
                <Ionicons name="gift-outline" size={28} color="#5B1E82" />
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={styles.panelTitle}>Gerenciar Presentes</Text>
                  <Text style={styles.panelSub}>
                    Insira, altere e confira o que cada convidado escolheu
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={22} color="#999" />
              </TouchableOpacity>
            ) : null}

            {ehNoivo ? (
              <TouchableOpacity
                style={styles.editEventBtn}
                onPress={abrirEditarEvento}
              >
                <Ionicons name="create-outline" size={18} color="#7B6CF6" />
                <Text style={styles.editEventText}>Editar dados do evento</Text>
              </TouchableOpacity>
            ) : null}
          </>
        )}

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={modalEventoVisivel}
        animationType="slide"
        transparent
        onRequestClose={() => setModalEventoVisivel(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {editandoEvento ? 'Editar evento' : 'Novo evento'}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Nome do evento"
              placeholderTextColor="#999"
              value={nomeEvento}
              onChangeText={setNomeEvento}
            />
            <TextInput
              style={styles.input}
              placeholder="Data (DD/MM/AAAA)"
              placeholderTextColor="#999"
              keyboardType="numeric"
              maxLength={10}
              value={dataEvento}
              onChangeText={(t) => setDataEvento(mascararData(t))}
            />
            <TextInput
              style={styles.input}
              placeholder="Orçamento total (R$)"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={orcamentoEvento}
              onChangeText={setOrcamentoEvento}
            />
            {erroEvento ? <Text style={styles.errorText}>{erroEvento}</Text> : null}
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.btnSecondary}
                onPress={() => setModalEventoVisivel(false)}
              >
                <Text style={styles.btnSecondaryText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btnPrimary, { flex: 1 }]} onPress={salvarEvento}>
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
  welcomeSection: { paddingHorizontal: 25, paddingTop: 60, paddingBottom: 10 },
  welcomeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  welcomeText: { fontSize: 28, fontWeight: 'bold' },
  countdown: { color: '#5B1E82', marginTop: 4, fontWeight: 'bold' },
  contaBtn: { padding: 4, marginLeft: 10 },
  notifBtn: { padding: 4, position: 'relative' },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FF5252',
    borderRadius: 9,
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#F1F1F5',
  },
  badgeText: { color: '#FFF', fontSize: 9, fontWeight: 'bold' },
  content: { padding: 20 },
  mainCard: { backgroundColor: '#FFF', borderRadius: 25, padding: 30, alignItems: 'center', marginBottom: 20, elevation: 4 },
  progressCircle: { width: 160, height: 160, borderRadius: 80, borderWidth: 8, borderColor: '#6A1B9A', justifyContent: 'center', alignItems: 'center' },
  mainValue: { fontSize: 20, fontWeight: 'bold' },
  subValue: { color: '#999', marginTop: 4 },
  cardInfoText: { marginTop: 14, color: '#666' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  smallCard: { backgroundColor: '#FFF', borderRadius: 20, width: '48%', padding: 18, elevation: 2 },
  smallCardValue: { fontSize: 24, fontWeight: 'bold' },
  smallCardLabel: { color: '#666' },
  smallSub: { color: '#999', fontSize: 12, marginTop: 6 },
  tasksSection: { marginTop: 20, marginBottom: 6 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  emptyTasksCard: { backgroundColor: '#FFF', borderRadius: 15, padding: 16, alignItems: 'center', elevation: 1 },
  emptyTasksText: { color: '#666', fontWeight: '500' },
  taskDashboardCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 15, padding: 14, marginBottom: 8, elevation: 1 },
  taskCardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 10 },
  taskDashboardTitle: { fontSize: 14, fontWeight: '500', color: '#333', flex: 1 },
  taskDashboardDate: { fontSize: 12, fontWeight: 'bold', color: '#7B6CF6', backgroundColor: '#EEEAFE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  taskDashboardDateNo: { fontSize: 12, color: '#999', paddingHorizontal: 10, paddingVertical: 4 },
  perPersonCard: {
    backgroundColor: '#EEEAFE',
    borderRadius: 18,
    padding: 18,
    marginTop: 14,
    alignItems: 'center',
  },
  perPersonLabel: { color: '#5B1E82', fontWeight: 'bold' },
  perPersonValue: {
    color: '#4A148C',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  perPersonSub: { color: '#7E57C2', fontSize: 12, marginTop: 4 },
  panelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 16,
    marginTop: 14,
    elevation: 2,
  },
  panelTitle: { color: '#333', fontSize: 16, fontWeight: 'bold' },
  panelSub: { color: '#666', fontSize: 12, marginTop: 2 },
  editEventBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginTop: 14,
  },
  atrasadaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 4,
  },
  atrasadaText: {
    color: '#FF5252',
    fontSize: 12,
    fontWeight: 'bold',
  },
  editEventText: { color: '#7B6CF6', fontWeight: 'bold', marginLeft: 6 },
  ctaCard: { backgroundColor: '#FFF', borderRadius: 25, padding: 30, alignItems: 'center', elevation: 4 },
  ctaTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginTop: 12 },
  ctaSubtitle: { color: '#666', textAlign: 'center', marginTop: 8, marginBottom: 20 },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 16, borderRadius: 15, alignItems: 'center' },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  logoutButton: { backgroundColor: '#FF5252', padding: 15, borderRadius: 15, alignItems: 'center', marginTop: 30 },
  logoutText: { color: '#FFF', fontWeight: 'bold' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 24 },
  modalCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 16 },
  input: { backgroundColor: '#F1F3F5', padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#EEE' },
  errorText: { color: '#FF5252', marginBottom: 8, fontWeight: 'bold' },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  btnSecondary: { padding: 16, borderRadius: 15, alignItems: 'center', flex: 1, borderWidth: 1, borderColor: '#DDD' },
  btnSecondaryText: { color: '#666', fontWeight: 'bold' },
});