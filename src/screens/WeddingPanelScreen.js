import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext.js';
import { useFeedback } from '../contexts/FeedbackContext.js';
import {
  adicionarCor,
  adicionarItemTraje,
  getEventoByUsuario,
  listarGuiaTraje,
  listarPaletaCores,
  removerCor,
  removerItemTraje,
} from '../services/EventService.js';
import { gerarPdfGuiaPadrinhos } from '../utils/pdfGenerator.js';
import styles from './WeddingPanelScreen.styles.js';
import ColorPicker from '../components/ColorPicker.js';

export default function WeddingPanelScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { mostrarMensagem } = useFeedback();

  const [evento, setEvento] = useState(null);
  const [paleta, setPaleta] = useState([]);
  const [trajes, setTrajes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [gerandoPdf, setGerandoPdf] = useState(false);

  const [novoHex, setNovoHex] = useState('');
// ...
  const handleCompartilharGuia = async () => {
    if (!evento || (paleta.length === 0 && trajes.length === 0)) {
      mostrarMensagem('Adicione cores ou trajes antes de compartilhar.', 'info');
      return;
    }
    setGerandoPdf(true);
    const r = await gerarPdfGuiaPadrinhos({ evento, paleta, trajes });
    setGerandoPdf(false);
    if (r.success) {
      mostrarMensagem('Guia gerado com sucesso!', 'success');
    } else {
      mostrarMensagem(r.error, 'error');
    }
  };

  const [novoPantone, setNovoPantone] = useState('');
  const [erroCor, setErroCor] = useState('');

  const [novaDescricao, setNovaDescricao] = useState('');
  const [novaRef, setNovaRef] = useState('');
  const [erroTraje, setErroTraje] = useState('');

  const carregar = useCallback(async () => {
    setCarregando(true);
    const ev = await getEventoByUsuario(user.id);
    if (!ev) {
      setEvento(null);
      setPaleta([]);
      setTrajes([]);
      setCarregando(false);
      return;
    }
    setEvento(ev);
    const [p, g] = await Promise.all([
      listarPaletaCores(ev.id),
      listarGuiaTraje(ev.id),
    ]);
    setPaleta(p || []);
    setTrajes(g || []);
    setCarregando(false);
  }, [user.id]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const handleAdicionarCor = async () => {
    setErroCor('');
    if (!novoHex.trim()) {
      setErroCor('Digite a cor em hex (ex: #5B1E82).');
      return;
    }
    const r = await adicionarCor({
      corHex: novoHex,
      corPantone: novoPantone || null,
      eventoId: evento.id,
    });
    if (!r.success) {
      setErroCor(r.error || 'Nao foi possivel adicionar.');
      return;
    }
    setNovoHex('');
    setNovoPantone('');
    carregar();
  };

  const handleRemoverCor = async (id) => {
    await removerCor(id);
    carregar();
  };

  const handleAdicionarTraje = async () => {
    setErroTraje('');
    if (!novaDescricao.trim()) {
      setErroTraje('Descreva o item do guia.');
      return;
    }
    const r = await adicionarItemTraje({
      descricao: novaDescricao,
      referenciaVisual: novaRef || null,
      eventoId: evento.id,
    });
    if (!r.success) {
      setErroTraje(r.error || 'Nao foi possivel adicionar.');
      return;
    }
    setNovaDescricao('');
    setNovaRef('');
    carregar();
  };

  const handleRemoverTraje = async (id) => {
    await removerItemTraje(id);
    carregar();
  };

  if (user?.plano !== 'premium') {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Painel Visual</Text>
      </View>

      <View style={{ padding: 20 }}>
        <Text
  style={{
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
  }}
>
  Esta funcionalidade é exclusiva para usuários Premium.
  {'\n\n'}
  Faça upgrade para desbloquear a paleta de cores,
  guia de traje e outros recursos avançados.
</Text>

<TouchableOpacity
  style={{
    backgroundColor: '#7B6CF6',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
    elevation: 4,
  }}
  onPress={() => navigation.navigate('PremiumUpgrade')}
>
  <Text
    style={{
      color: '#FFF',
      fontWeight: 'bold',
      fontSize: 16,
    }}
  >
    Fazer Upgrade para Premium
  </Text>
</TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>Voltar</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.shareBtn, gerandoPdf && { opacity: 0.5 }]} 
            onPress={handleCompartilharGuia}
            disabled={gerandoPdf}
          >
            {gerandoPdf ? (
              <ActivityIndicator size="small" color="#FFF" />
            ) : (
              <Ionicons name="share-outline" size={24} color="#FFF" />
            )}
          </TouchableOpacity>
        </View>
        <Text style={styles.title}>Painel Visual</Text>
        <Text style={styles.subtitle}>
          Defina paleta de cores e guia de traje para os convidados
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {carregando ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#5B1E82" />
          </View>
        ) : !evento ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sem evento ativo</Text>
            <Text style={styles.cardHint}>
              Cadastre seu evento na tela de Início antes de configurar o
              painel.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Paleta de cores</Text>
              <Text style={styles.cardHint}>
                Cores oficiais que orientam padrinhos, madrinhas e fornecedores.
              </Text>

              {paleta.length === 0 ? (
                <Text style={styles.emptyText}>Nenhuma cor cadastrada.</Text>
              ) : (
                <View style={styles.paletaRow}>
                  {paleta.map((p) => (
                    <View key={p.id} style={styles.swatchWrap}>
                      <View
                        style={[styles.swatch, { backgroundColor: p.corHex }]}
                      />
                      <Text style={styles.swatchHex}>{p.corHex}</Text>
                      {p.corPantone ? (
                        <Text style={styles.swatchPantone}>{p.corPantone}</Text>
                      ) : null}
                      <TouchableOpacity
                        style={styles.removeBtn}
                        onPress={() => handleRemoverCor(p.id)}
                      >
                        <Text style={styles.removeText}>Remover</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}

              <ColorPicker valor={novoHex} onChange={setNovoHex} />

              <View style={[styles.inputRow, { marginTop: 14 }]}>
                <TextInput
                  style={styles.inputPantone}
                  placeholder="Pantone (opcional)"
                  placeholderTextColor="#999"
                  value={novoPantone}
                  onChangeText={setNovoPantone}
                />
                <TouchableOpacity
                  style={[styles.addBtn, { flex: 1, marginLeft: 8 }]}
                  onPress={handleAdicionarCor}
                >
                  <Text style={styles.addBtnText}>Adicionar cor</Text>
                </TouchableOpacity>
              </View>
              {erroCor ? <Text style={styles.errorText}>{erroCor}</Text> : null}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Guia de traje</Text>
              <Text style={styles.cardHint}>
                Orientações de vestimenta — exibido para todos os convidados.
              </Text>

              {trajes.length === 0 ? (
                <Text style={styles.emptyText}>Nenhum item cadastrado.</Text>
              ) : (
                trajes.map((t) => (
                  <View key={t.id} style={styles.trajeItem}>
                    <View style={styles.trajeBody}>
                      <Text style={styles.trajeDesc}>{t.descricao}</Text>
                      {t.referenciaVisual ? (
                        <Text style={styles.trajeRef}>
                          {t.referenciaVisual}
                        </Text>
                      ) : null}
                    </View>
                    <TouchableOpacity
                      style={styles.trashBtn}
                      onPress={() => handleRemoverTraje(t.id)}
                    >
                      <Ionicons name="trash-outline" size={20} color="#999" />
                    </TouchableOpacity>
                  </View>
                ))
              )}

              <View style={[styles.inputRow, { marginTop: 12 }]}>
                <TextInput
                  style={styles.inputDescricao}
                  placeholder="Ex: Padrinhos com terno marinho"
                  placeholderTextColor="#999"
                  value={novaDescricao}
                  onChangeText={setNovaDescricao}
                />
                <TouchableOpacity
                  style={styles.addBtn}
                  onPress={handleAdicionarTraje}
                >
                  <Text style={styles.addBtnText}>+</Text>
                </TouchableOpacity>
              </View>
              <TextInput
                style={styles.inputRef}
                placeholder="Link/referência visual (opcional)"
                placeholderTextColor="#999"
                autoCapitalize="none"
                value={novaRef}
                onChangeText={setNovaRef}
              />
              {erroTraje ? (
                <Text style={styles.errorText}>{erroTraje}</Text>
              ) : null}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
