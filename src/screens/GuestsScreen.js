import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';

import { useAuth } from '../contexts/AuthContext.js';
import { getEventoByUsuario } from '../services/EventService.js';
import {
  listarConvidados,
  contarConvidados,
  atualizarStatusRSVP,
  removerConvidado,
} from '../services/GuestService.js';
import { contarMesasComConvidados } from '../services/TableService.js';

const ROTULOS_CATEGORIA = {
  familia: 'Família',
  padrinho: 'Padrinhos',
  madrinha: 'Madrinhas',
  amigos: 'Amigos',
};

const ORDEM_CATEGORIAS = ['familia', 'padrinho', 'madrinha', 'amigos'];

const PROXIMO_STATUS = {
  pendente: 'confirmado',
  confirmado: 'recusado',
  recusado: 'pendente',
};

const ROTULOS_STATUS = {
  pendente: 'Pendente',
  confirmado: 'Confirmado',
  recusado: 'Recusado',
};

export default function GuestsScreen() {
  const { user } = useAuth();
  const navigation = useNavigation();
  const [evento, setEvento] = useState(null);
  const [convidados, setConvidados] = useState([]);
  const [contadores, setContadores] = useState({ total: 0, confirmados: 0, pendentes: 0, recusados: 0 });
  const [mesasComConvidados, setMesasComConvidados] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState('');
  const [statusSelecionado, setStatusSelecionado] = useState('todos');

  const carregar = useCallback(async () => {
    setCarregando(true);
    const ev = await getEventoByUsuario(user.id);
    setEvento(ev);
    if (ev) {
      const lista = await listarConvidados(ev.id);
      setConvidados(lista);
      const [c, totalMesas] = await Promise.all([
        contarConvidados(ev.id),
        contarMesasComConvidados(ev.id),
      ]);
      setContadores(c);
      setMesasComConvidados(totalMesas);
    } else {
      setConvidados([]);
      setMesasComConvidados(0);
    }
    setCarregando(false);
  }, [user.id]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const ciclarRSVP = async (convidado) => {
    const proximo = PROXIMO_STATUS[convidado.statusRSVP] || 'confirmado';
    await atualizarStatusRSVP(convidado.id, proximo);
    carregar();
  };

  const copiarCodigo = async (convidado) => {
    if (!convidado.codigoConvite) return;
    await Clipboard.setStringAsync(convidado.codigoConvite);
    Alert.alert(
      'Código copiado',
      `${convidado.codigoConvite} já está na área de transferência.`
    );
  };

  const abrirAcoes = (convidado) => {
    const opcoes = [
      {
        text: 'Editar',
        onPress: () =>
          navigation.navigate('AddGuest', {
            convidadoId: convidado.id,
            eventoId: evento?.id,
          }),
      },
    ];
    if (convidado.codigoConvite && !convidado.usuario_id) {
      opcoes.push({
        text: 'Copiar código de convite',
        onPress: () => copiarCodigo(convidado),
      });
    }
    opcoes.push({
      text: 'Excluir',
      style: 'destructive',
      onPress: async () => {
        await removerConvidado(convidado.id);
        carregar();
      },
    });
    opcoes.push({ text: 'Cancelar', style: 'cancel' });
    Alert.alert(convidado.nome, 'O que você quer fazer?', opcoes);
  };

  const convidadosFiltrados = convidados.filter((c) => {
    const bateTexto = c.nome.toLowerCase().includes(busca.toLowerCase());
    const bateStatus = statusSelecionado === 'todos' || c.statusRSVP === statusSelecionado;
    return bateTexto && bateStatus;
  });

  const grupos = convidadosFiltrados.reduce((acc, c) => {
    if (!acc[c.categoria]) acc[c.categoria] = [];
    acc[c.categoria].push(c);
    return acc;
  }, {});

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Convidados</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.buscaContainer}>
          <TextInput
            style={styles.buscaInput}
            placeholder="Buscar convidado por nome..."
            placeholderTextColor="#999"
            value={busca}
            onChangeText={setBusca}
          />
          {busca !== '' && (
            <TouchableOpacity onPress={() => setBusca('')} style={styles.limparBotao}>
              <Text style={{ color: '#999', fontWeight: 'bold' }}>X</Text>
            </TouchableOpacity>
          )}
        </View>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.filtrosScroll}
          contentContainerStyle={styles.filtrosContainer}
        >
          {['todos', 'confirmado', 'pendente', 'recusado'].map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filtroPill,
                statusSelecionado === status && styles.filtroPillAtivo,
              ]}
              onPress={() => setStatusSelecionado(status)}
            >
              <Text
                style={[
                  styles.filtroPillText,
                  statusSelecionado === status && styles.filtroPillTextAtivo,
                ]}
              >
                {status === 'todos' ? 'Todos' : ROTULOS_STATUS[status]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{contadores.total}</Text>
          <Text style={styles.summaryLabel}>convidados cadastrados</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryChip}>
              <Text style={styles.chipText}>{contadores.confirmados} confirmados</Text>
            </View>
            <View style={styles.summaryChip}>
              <Text style={styles.chipText}>{contadores.pendentes} pendentes</Text>
            </View>
            <View style={styles.summaryChip}>
              <Text style={styles.chipText}>{contadores.recusados} recusados</Text>
            </View>
          </View>
          <Text style={styles.tablesSummary}>
            {mesasComConvidados} mesa{mesasComConvidados === 1 ? '' : 's'} com convidados
          </Text>
        </View>

        {carregando ? (
          <ActivityIndicator color="#5B1E82" style={{ marginTop: 20 }} />
        ) : !evento ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              Cadastre primeiro um evento na tela de Início.
            </Text>
          </View>
        ) : convidados.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Nenhum convidado cadastrado ainda.</Text>
          </View>
        ) : convidadosFiltrados.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Nenhum convidado encontrado para este filtro. 🔍</Text>
          </View>
        ) : (
          ORDEM_CATEGORIAS.filter((cat) => grupos[cat]?.length).map((categoria) => (
            <View key={categoria}>
              <Text style={styles.sectionTitle}>{ROTULOS_CATEGORIA[categoria] || categoria}</Text>
              {grupos[categoria].map((g) => (
                <TouchableOpacity
                  key={g.id}
                  style={styles.guestCard}
                  onPress={() => ciclarRSVP(g)}
                  onLongPress={() => abrirAcoes(g)}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.guestName}>{g.nome}</Text>
                    {g.telefone ? (
                      <Text style={styles.guestStatus}>{g.telefone}</Text>
                    ) : null}
                    {g.codigoConvite && !g.usuario_id ? (
                      <TouchableOpacity onPress={() => copiarCodigo(g)}>
                        <Text style={styles.codigoConvite}>
                          Código: {g.codigoConvite} · toque para copiar
                        </Text>
                      </TouchableOpacity>
                    ) : null}
                    {g.usuario_id ? (
                      <Text style={styles.codigoVinculado}>
                        Convite vinculado
                      </Text>
                    ) : null}
                    <Text style={styles.tableInfo}>
                      Mesa: {g.mesaNome || 'Sem mesa'}
                    </Text>
                  </View>
                  <View style={[styles.badgeStatus, badgeStyle(g.statusRSVP)]}>
                    <Text style={[styles.badgeStatusText, badgeTextStyle(g.statusRSVP)]}>
                      {ROTULOS_STATUS[g.statusRSVP]}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))
        )}

        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => {
            if (!evento) return;
            navigation.navigate('AddGuest', { eventoId: evento.id });
          }}
          disabled={!evento}
        >
          <Text style={styles.btnText}>Adicionar convidado</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.btnSecondary}
          onPress={() => {
            if (!evento) return;
            navigation.navigate('Tables');
          }}
          disabled={!evento}
        >
          <Text style={styles.btnSecondaryText}>Gerenciar mesas</Text>
        </TouchableOpacity>
        
        {convidados.length > 0 ? (
          <Text style={styles.dica}>
            Toque para ciclar status · Segure para editar/excluir
          </Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function badgeStyle(status) {
  if (status === 'confirmado') return { backgroundColor: '#E8F5E9' };
  if (status === 'recusado') return { backgroundColor: '#FFEBEE' };
  return { backgroundColor: '#FFF3E0' };
}

function badgeTextStyle(status) {
  if (status === 'confirmado') return { color: '#2E7D32' };
  if (status === 'recusado') return { color: '#C62828' };
  return { color: '#E65100' };
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  header: { backgroundColor: '#5B1E82', paddingHorizontal: 25, paddingTop: 55, paddingBottom: 35, borderBottomLeftRadius: 35, borderBottomRightRadius: 35 },
  title: { color: '#FFF', fontSize: 30, fontWeight: 'bold' },
  content: { padding: 20 },
  summaryCard: { backgroundColor: '#FFF', borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 16, elevation: 3 },
  summaryValue: { color: '#5B1E82', fontSize: 42, fontWeight: 'bold' },
  summaryLabel: { color: '#666', marginTop: 4 },
  summaryRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12, justifyContent: 'center' },
  summaryChip: { backgroundColor: '#EEEAFE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  chipText: { color: '#5B1E82', fontSize: 12, fontWeight: 'bold' },
  tablesSummary: { color: '#666', fontSize: 13, marginTop: 12, fontWeight: 'bold' },
  sectionTitle: { color: '#333', fontWeight: 'bold', fontSize: 16, marginBottom: 8, marginTop: 8 },
  guestCard: { backgroundColor: '#FFF', borderRadius: 18, padding: 18, marginBottom: 12, elevation: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  guestName: { fontSize: 17, fontWeight: 'bold', color: '#333' },
  guestStatus: { color: '#666', marginTop: 4 },
  badgeStatus: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  badgeStatusText: { fontWeight: 'bold', fontSize: 12 },
  emptyCard: { backgroundColor: '#FFF', padding: 24, borderRadius: 18, alignItems: 'center', marginBottom: 16, elevation: 1 },
  emptyText: { color: '#666', textAlign: 'center' },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 12 },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  btnSecondary: { borderWidth: 1, borderColor: '#7B6CF6', padding: 16, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  btnSecondaryText: { color: '#5B1E82', fontSize: 16, fontWeight: 'bold' },
  dica: { color: '#999', fontSize: 12, textAlign: 'center', marginTop: 10 },
  codigoConvite: {
    color: '#7B6CF6',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
    letterSpacing: 1,
  },
  codigoVinculado: {
    color: '#43A047',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  },
  buscaContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 15,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  buscaInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333',
  },
  limparBotao: {
    padding: 8,
  },
  filtrosScroll: {
    marginBottom: 16,
  },
  filtrosContainer: {
    gap: 8,
    paddingRight: 20,
  },
  filtroPill: {
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E1E1E5',
    elevation: 1,
  },
  filtroPillAtivo: {
    backgroundColor: '#5B1E82',
    borderColor: '#5B1E82',
  },
  filtroPillText: {
    color: '#666',
    fontWeight: 'bold',
    fontSize: 13,
  },
  filtroPillTextAtivo: {
    color: '#FFF',
  },
  tableInfo: {
    color: '#5B1E82',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  },
});