import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import { useAuth } from '../contexts/AuthContext.js';
import { listarEventosDoConvidado } from '../services/GuestService.js';
import styles, { STATUS_COR, STATUS_LABEL } from './MyEventsScreen.styles.js';

function formatarData(iso) {
  if (!iso) return 'Data a definir';
  const partes = iso.split('-');
  if (partes.length === 3) return `${partes[2]}/${partes[1]}/${partes[0]}`;
  return iso;
}

export default function MyEventsScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      setCarregando(true);
      listarEventosDoConvidado(user.id)
        .then((rows) => {
          if (ativo) setEventos(rows || []);
        })
        .finally(() => {
          if (ativo) setCarregando(false);
        });
      return () => {
        ativo = false;
      };
    }, [user.id])
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <View>
            <Text style={styles.hello}>Olá,</Text>
            <Text style={styles.name}>{user?.nome || 'Convidado'}</Text>
          </View>
          <TouchableOpacity
            style={styles.accountBtn}
            onPress={() => navigation.navigate('Account')}
          >
            <Text style={styles.accountBtnText}>Conta</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Meus convites</Text>

        {carregando ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#5B1E82" />
          </View>
        ) : eventos.length === 0 ? (
          <>
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>Nenhum convite ainda</Text>
              <Text style={styles.emptyText}>
                Vincule-se a um evento para visualizar detalhes e confirmar sua
                presença.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => navigation.navigate('VincularEvento')}
            >
              <Text style={styles.primaryBtnText}>Vincular a um evento</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            {eventos.map((ev) => (
              <TouchableOpacity
                key={ev.convidadoId}
                style={styles.card}
                onPress={() =>
                  navigation.navigate('DetalheEvento', {
                    eventoId: ev.id,
                    convidadoId: ev.convidadoId,
                  })
                }
              >
                <View style={styles.cardRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.eventName}>{ev.nome}</Text>
                    <Text style={styles.eventDate}>{formatarData(ev.data)}</Text>
                  </View>
                </View>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: STATUS_COR[ev.statusRSVP] || '#999' },
                  ]}
                >
                  <Text style={styles.badgeText}>
                    {STATUS_LABEL[ev.statusRSVP] || ev.statusRSVP}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => navigation.navigate('VincularEvento')}
            >
              <Text style={styles.primaryBtnText}>Vincular a outro evento</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
