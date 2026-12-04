import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../contexts/AuthContext.js';
import {
  listarNotificacoes,
  marcarTodasLidas,
  removerNotificacao,
} from '../services/NotificationService.js';
import { useFeedback } from '../contexts/FeedbackContext.js';

export default function NotificationsScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { mostrarMensagem } = useFeedback();
  const [notificacoes, setNotificacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    setCarregando(true);
    const nots = await listarNotificacoes(user.id, 50);
    setNotificacoes(nots || []);
    await marcarTodasLidas(user.id);
    setCarregando(false);
  }, [user.id]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const handleRemover = async (id) => {
    await removerNotificacao(id);
    setNotificacoes((prev) => prev.filter((n) => n.id !== id));
    mostrarMensagem('Notificação removida.', 'success');
  };

  const renderItem = ({ item }) => (
    <View style={styles.notifItem}>
      <View style={[styles.iconWrap, { backgroundColor: getBg(item.tipo) }]}>
        <Ionicons name={getIcon(item.tipo)} size={24} color={getColor(item.tipo)} />
      </View>
      <View style={styles.contentWrap}>
        <Text style={styles.msg}>{item.mensagem}</Text>
        <Text style={styles.date}>
          {new Date(item.dataEnvio).toLocaleString('pt-BR')}
        </Text>
      </View>
      <TouchableOpacity style={styles.deleteBtn} onPress={() => handleRemover(item.id)}>
        <Ionicons name="close" size={20} color="#999" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Notificações</Text>
      </View>

      {carregando ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#5B1E82" />
        </View>
      ) : notificacoes.length === 0 ? (
        <View style={styles.center}>
          <Ionicons name="notifications-off-outline" size={64} color="#CCC" />
          <Text style={styles.emptyText}>Nenhuma notificação por enquanto.</Text>
        </View>
      ) : (
        <FlatList
          data={notificacoes}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
}

function getIcon(tipo) {
  if (tipo?.startsWith('rsvp_confirmado')) return 'checkmark-circle-outline';
  if (tipo?.startsWith('rsvp_recusado')) return 'close-circle-outline';
  return 'information-circle-outline';
}

function getBg(tipo) {
  if (tipo?.includes('confirmado')) return '#E8F5E9';
  if (tipo?.includes('recusado')) return '#FFEBEE';
  return '#E1DCFB';
}

function getColor(tipo) {
  if (tipo?.includes('confirmado')) return '#43A047';
  if (tipo?.includes('recusado')) return '#E53935';
  return '#5B1E82';
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  header: {
    backgroundColor: '#5B1E82',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: { marginRight: 15 },
  title: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyText: { color: '#999', marginTop: 15, textAlign: 'center' },
  list: { padding: 15 },
  notifItem: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 1,
  },
  iconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  contentWrap: { flex: 1 },
  msg: { color: '#333', fontSize: 14, lineHeight: 20 },
  date: { color: '#999', fontSize: 11, marginTop: 4 },
  deleteBtn: { padding: 5 },
});
