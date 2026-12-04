// src/screens/GuestEventDetailScreen.js
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';

import {
  contarConvidados,
  confirmarPresenca,
  getConvidadoById,
  recusarPresenca,
} from '../services/GuestService.js';
import {
  getEventoById,
  listarGuiaTraje,
  listarPaletaCores,
} from '../services/EventService.js';
import {
  listarMesasDisponiveisParaConvidado,
  vincularConvidadoAMesa,
} from '../services/TableService.js';
import styles, { STATUS_COR, STATUS_LABEL } from './GuestEventDetailScreen.styles.js';

function formatarData(iso) {
  if (!iso) return 'Data a definir';
  const partes = iso.split('-');
  if (partes.length === 3) return `${partes[2]}/${partes[1]}/${partes[0]}`;
  return iso;
}

const ROTULO_FUNCAO = {
  familia: 'parte da família',
  padrinho: 'padrinho',
  madrinha: 'madrinha',
  amigos: 'amigo(a)',
  padrinhos: 'padrinho/madrinha',
};

function formatarMoeda(valor) {
  return `R$ ${(Number(valor) || 0).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const ROTULO_CATEGORIA = {
  familia: 'Família',
  padrinho: 'Padrinho',
  madrinha: 'Madrinha',
  amigos: 'Amigos',
};

const ROTULO_TIPO_MESA = {
  livre: 'Livre',
  familia: 'Família',
  amigos: 'Amigos',
  padrinhos: 'Padrinhos/Madrinhas',
};

export default function GuestEventDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { eventoId, convidadoId } = route.params || {};

  const [evento, setEvento] = useState(null);
  const [convidado, setConvidado] = useState(null);
  const [paleta, setPaleta] = useState([]);
  const [trajes, setTrajes] = useState([]);
  const [contagem, setContagem] = useState(null);
  const [mesasDisponiveis, setMesasDisponiveis] = useState([]);

  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [salvandoMesa, setSalvandoMesa] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    const [ev, cv, pa, gt, ct, mesas] = await Promise.all([
      getEventoById(eventoId),
      getConvidadoById(convidadoId),
      listarPaletaCores(eventoId),
      listarGuiaTraje(eventoId),
      contarConvidados(eventoId),
      listarMesasDisponiveisParaConvidado(convidadoId),
    ]);
    setEvento(ev);
    console.log('EVENTO:', ev);
    setConvidado(cv);
    setPaleta(pa || []);
    setTrajes(gt || []);
    setContagem(ct);
    setMesasDisponiveis(mesas || []);
    setCarregando(false);
  }, [eventoId, convidadoId]);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      carregar().catch(() => {
        if (ativo) setCarregando(false);
      });
      return () => {
        ativo = false;
      };
    }, [carregar])
  );

  const acao = async (tipo) => {
    if (salvando) return;
    setSalvando(true);
    if (tipo === 'confirmar') await confirmarPresenca(convidadoId);
    else await recusarPresenca(convidadoId);
    await carregar();
    setSalvando(false);
    Alert.alert(
      tipo === 'confirmar' ? 'Presença confirmada' : 'Presença recusada',
      tipo === 'confirmar'
        ? 'Os noivos serão notificados. Obrigado por confirmar!'
        : 'Os noivos serão notificados da sua resposta.'
    );
  };

  const escolherMesa = async (mesa) => {
    if (salvandoMesa || mesa.id === convidado.mesa_id) return;
    setSalvandoMesa(true);
    const resultado = await vincularConvidadoAMesa(convidadoId, mesa.id);
    setSalvandoMesa(false);
    if (!resultado.success) {
      Alert.alert('Não foi possível escolher a mesa', resultado.error || 'Tente novamente.');
      return;
    }
    await carregar();
    Alert.alert('Mesa escolhida', `Sua mesa agora é ${mesa.nome}.`);
  };

  if (carregando || !evento || !convidado) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color="#5B1E82" />
        </View>
      </SafeAreaView>
    );
  }

  const status = convidado.statusRSVP;
  const confirmados = contagem?.confirmados || 0;
  const orcamento = Number(evento.orcamentoTotal) || 0;
  const custoPorPessoa = confirmados > 0 ? orcamento / confirmados : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{evento.nome}</Text>
        <Text style={styles.subtitle}>
          Você é {ROTULO_FUNCAO[convidado.categoria] || convidado.categoria} ·
          Organizado por {evento.organizador}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.statusCard}>
          <Text style={styles.label}>Seu RSVP</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: STATUS_COR[status] || '#999' },
            ]}
          >
            <Text style={styles.statusBadgeText}>
              {STATUS_LABEL[status] || status}
            </Text>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={[
                styles.btnConfirm,
                (status === 'confirmado' || salvando) && styles.btnDisabled,
              ]}
              onPress={() => acao('confirmar')}
              disabled={status === 'confirmado' || salvando}
            >
              <Text style={styles.btnText}>
                {status === 'confirmado' ? 'Já confirmado' : 'Confirmar presença'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.btnRefuse,
                (status === 'recusado' || salvando) && styles.btnDisabled,
              ]}
              onPress={() => acao('recusar')}
              disabled={status === 'recusado' || salvando}
            >
              <Text style={styles.btnText}>
                {status === 'recusado' ? 'Já recusado' : 'Recusar'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Informações do evento</Text>
          <Text style={styles.label}>Data</Text>
          <Text style={styles.value}>{formatarData(evento.data)}</Text>

          <Text style={[styles.label, { marginTop: 12 }]}>Sua categoria</Text>
          <Text style={styles.value}>
            {ROTULO_CATEGORIA[convidado.categoria] || convidado.categoria}
          </Text>
 

        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sua mesa</Text>
          <Text style={styles.label}>Mesa atual</Text>
          <Text style={styles.value}>{convidado.mesaNome || 'Sem mesa escolhida'}</Text>

          <Text style={[styles.label, { marginTop: 12 }]}>Mesas disponíveis</Text>
          {mesasDisponiveis.length === 0 ? (
            <Text style={styles.emptyText}>
              Nenhuma mesa compatível com vagas disponível no momento.
            </Text>
          ) : (
            mesasDisponiveis.map((mesa) => {
              const selecionada = mesa.id === convidado.mesa_id;
              return (
                <TouchableOpacity
                  key={mesa.id}
                  style={[
                    styles.tableOption,
                    selecionada && styles.tableOptionSelected,
                    salvandoMesa && styles.btnDisabled,
                  ]}
                  onPress={() => escolherMesa(mesa)}
                  disabled={selecionada || salvandoMesa}
                >
                  <Text style={styles.tableOptionTitle}>
                    {mesa.nome} - {mesa.ocupacao}/{mesa.capacidade} lugares
                  </Text>
                  <Text style={styles.tableOptionSub}>
                    {selecionada
                      ? 'Mesa escolhida'
                      : `Público: ${ROTULO_TIPO_MESA[mesa.tipo] || ROTULO_TIPO_MESA.livre}`}
                  </Text>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {/* 🚀 BOTÃO ADICIONADO: Integração com a Lista de Presentes */}
        <TouchableOpacity 
          style={{
            backgroundColor: '#7B6CF6',
            marginHorizontal: 4,
            padding: 16,
            borderRadius: 15,
            alignItems: 'center',
            marginBottom: 20,
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
          }}
          onPress={() => {
  if (evento.planoOrganizador !== 'premium') {
    Alert.alert(
      'Recurso Premium',
      'A lista de presentes está disponível apenas para casamentos Premium.'
    );
    return;
  }

  navigation.navigate('ListaPresentes');
}}
        >
          <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold' }}>
            🎁 Ver Lista de Presentes
          </Text>
        </TouchableOpacity>

        {evento.planoOrganizador === 'premium' ? (
  <>
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Paleta de cores</Text>
      {paleta.length === 0 ? (
        <Text style={styles.emptyText}>
          Os noivos ainda não definiram a paleta.
        </Text>
      ) : (
        <View style={styles.paletaRow}>
          {paleta.map((p) => (
            <View key={p.id} style={{ alignItems: 'center', marginRight: 4 }}>
              <View
                style={[
                  styles.swatch,
                  { backgroundColor: p.corHex || '#DDD' },
                ]}
              />
              {p.corPantone ? (
                <Text style={styles.swatchLabel}>{p.corPantone}</Text>
              ) : null}
            </View>
          ))}
        </View>
      )}
    </View>

    <View style={styles.card}>
      <Text style={styles.cardTitle}>Guia de traje</Text>
      {trajes.length === 0 ? (
        <Text style={styles.emptyText}>
          Os noivos ainda não publicaram um guia de traje.
        </Text>
      ) : (
        trajes.map((t) => (
          <View key={t.id}>
            {t.descricao ? (
              <Text style={styles.bullet}>• {t.descricao}</Text>
            ) : null}
            {t.referenciaVisual ? (
              <Text style={styles.refLink}>{t.referenciaVisual}</Text>
            ) : null}
          </View>
        ))
      )}
    </View>
  </>
) : (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>Recursos Premium</Text>
    <Text style={styles.emptyText}>
      A paleta de cores e o guia de traje estão disponíveis apenas para convidados de casamentos Premium.
    </Text>
  </View>
)}
      </ScrollView>
    </SafeAreaView>
  );
}