import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import { useAuth } from '../contexts/AuthContext.js';
import { getEventoByUsuario } from '../services/EventService.js';

const ACOES = [
  {
    chave: 'convidado',
    titulo: 'Novo convidado',
    descricao: 'Adicione alguem a lista de convidados',
    icone: 'person-add-outline',
    aba: 'Convidados',
    rota: 'AddGuest',
  },
  {
    chave: 'tarefa',
    titulo: 'Nova tarefa',
    descricao: 'Crie um item da sua lista de tarefas',
    icone: 'checkbox-outline',
    aba: 'Tarefas',
  },
  {
    chave: 'despesa',
    titulo: 'Nova despesa',
    descricao: 'Registre um gasto no controle financeiro',
    icone: 'wallet-outline',
    aba: 'Financas',
  },
];

export default function QuickAddScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [eventoId, setEventoId] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      setCarregando(true);
      getEventoByUsuario(user.id)
        .then((ev) => {
          if (ativo) setEventoId(ev?.id || null);
        })
        .finally(() => {
          if (ativo) setCarregando(false);
        });
      return () => {
        ativo = false;
      };
    }, [user.id])
  );

  const acionar = (acao) => {
    if (!eventoId && acao.chave !== 'tarefa') {
      // tarefa tambem precisa de evento, mas a propria tela trata
    }
    if (acao.rota) {
      navigation.navigate(acao.aba, {
        screen: acao.rota,
        params: { eventoId },
      });
    } else {
      navigation.navigate(acao.aba);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>O que vamos adicionar?</Text>
        <Text style={styles.subtitle}>Atalhos para os fluxos mais comuns</Text>
      </View>

      <View style={styles.content}>
        {carregando ? (
          <ActivityIndicator color="#5B1E82" />
        ) : !eventoId ? (
          <View style={styles.emptyCard}>
            <Ionicons name="calendar-outline" size={36} color="#5B1E82" />
            <Text style={styles.emptyTitle}>Cadastre seu evento</Text>
            <Text style={styles.emptyText}>
              Volte para o Início e cadastre o evento antes de criar
              convidados, tarefas ou despesas.
            </Text>
          </View>
        ) : (
          ACOES.map((a) => (
            <TouchableOpacity
              key={a.chave}
              style={styles.card}
              onPress={() => acionar(a)}
            >
              <View style={styles.iconWrap}>
                <Ionicons name={a.icone} size={26} color="#5B1E82" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{a.titulo}</Text>
                <Text style={styles.cardSub}>{a.descricao}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          ))
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  header: {
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 25,
    backgroundColor: '#5B1E82',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  subtitle: { color: '#E1BEE7', marginTop: 4 },
  content: { padding: 20 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#EEEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardTitle: { color: '#333', fontSize: 16, fontWeight: 'bold' },
  cardSub: { color: '#666', fontSize: 13, marginTop: 2 },
  emptyCard: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    elevation: 1,
  },
  emptyTitle: {
    color: '#333',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 10,
  },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 6 },
});
