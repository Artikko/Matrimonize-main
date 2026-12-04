import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../contexts/AuthContext.js';
import { useFeedback } from '../contexts/FeedbackContext.js';
import { getEventoByUsuario } from '../services/EventService.js';
import { contarConvidados } from '../services/GuestService.js';
import {
  agregarPorCategoria,
  totaisDespesa,
} from '../services/ExpenseService.js';
import { gerarPdfFinanceiro } from '../utils/pdfGenerator.js';

function formatarMoeda(valor) {
  return `R$ ${(Number(valor) || 0).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function FinancialReportScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { mostrarMensagem } = useFeedback();
  const [evento, setEvento] = useState(null);
  const [totais, setTotais] = useState({ totalPrevisto: 0, totalPago: 0 });
  const [contagem, setContagem] = useState({ confirmados: 0, total: 0 });
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [gerandoPdf, setGerandoPdf] = useState(false);

  const carregar = useCallback(async () => {
    setCarregando(true);
    const ev = await getEventoByUsuario(user.id);
    setEvento(ev);
    if (!ev) {
      setCategorias([]);
      setCarregando(false);
      return;
    }
    const [t, c, agg] = await Promise.all([
      totaisDespesa(ev.id),
      contarConvidados(ev.id),
      agregarPorCategoria(ev.id),
    ]);
    setTotais(t);
    setContagem(c);
    setCategorias(agg || []);
    setCarregando(false);
  }, [user.id]);

  const handleExportar = async () => {
    if (user.plano === 'free') {
      mostrarMensagem('Exportação disponível apenas na versão Premium!', 'info');
      return;
    }
    
    setGerandoPdf(true);
    const result = await gerarPdfFinanceiro({ evento, totais, categorias, contagem });
    setGerandoPdf(false);
    
    if (result.success) {
      mostrarMensagem('Relatório gerado com sucesso!', 'success');
    } else {
      mostrarMensagem(result.error, 'error');
    }
  };

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const orcamento = Number(evento?.orcamentoTotal) || 0;
  const saldo = orcamento - totais.totalPago;
  const utilizado = orcamento > 0 ? Math.round((totais.totalPago / orcamento) * 100) : 0;
  const custoPorPessoa =
    contagem.confirmados > 0 ? orcamento / contagem.confirmados : 0;
  const totalGeralPrevisto = categorias.reduce(
    (acc, c) => acc + (c.totalPrevisto || 0),
    0
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Relatório Financeiro</Text>
        <Text style={styles.subtitle}>
          Visão consolidada das despesas e do orçamento
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {carregando ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#7B6CF6" />
          </View>
        ) : !evento ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              Cadastre seu evento para visualizar o relatório financeiro.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Resumo</Text>

              <View style={styles.row}>
                <Text style={styles.label}>Orçamento total</Text>
                <Text style={styles.valuePrimary}>{formatarMoeda(orcamento)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Total previsto</Text>
                <Text style={styles.value}>
                  {formatarMoeda(totais.totalPrevisto)}
                </Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Total pago</Text>
                <Text style={styles.value}>{formatarMoeda(totais.totalPago)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Saldo</Text>
                <Text
                  style={[
                    styles.value,
                    saldo < 0 ? styles.valueErro : styles.valueOk,
                  ]}
                >
                  {formatarMoeda(saldo)}
                </Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Utilizado</Text>
                <Text style={styles.value}>{utilizado}%</Text>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Custo por pessoa</Text>
              <Text style={styles.bigValue}>{formatarMoeda(custoPorPessoa)}</Text>
              <Text style={styles.caption}>
                considerando {contagem.confirmados} confirmado
                {contagem.confirmados === 1 ? '' : 's'} de {contagem.total}
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Por categoria</Text>
              {categorias.length === 0 ? (
                <Text style={styles.emptyText}>
                  Nenhuma despesa cadastrada ainda.
                </Text>
              ) : (
                categorias.map((c) => {
                  const peso =
                    totalGeralPrevisto > 0
                      ? Math.max(
                          4,
                          Math.round((c.totalPrevisto / totalGeralPrevisto) * 100)
                        )
                      : 0;
                  return (
                    <View key={c.categoria} style={styles.categoriaItem}>
                      <View style={styles.categoriaHeader}>
                        <Text style={styles.categoriaNome}>{c.categoria}</Text>
                        <Text style={styles.categoriaTotal}>
                          {formatarMoeda(c.totalPrevisto)}
                        </Text>
                      </View>
                      <View style={styles.barBg}>
                        <View style={[styles.barFill, { width: `${peso}%` }]} />
                      </View>
                      <Text style={styles.categoriaSub}>
                        {c.quantidade} item{c.quantidade === 1 ? '' : 's'} ·{' '}
                        {formatarMoeda(c.totalPago)} pagos
                      </Text>
                    </View>
                  );
                })
              )}
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Análise de Orçamento</Text>
              <View style={styles.analysisRow}>
                <Ionicons name="analytics-outline" size={24} color="#7B6CF6" />
                <Text style={styles.analysisText}>
                  {utilizado > 100 
                    ? 'Atenção! Você ultrapassou o orçamento planejado.' 
                    : utilizado > 80 
                    ? 'Cuidado, você está próximo de atingir o limite do orçamento.'
                    : 'Suas finanças estão sob controle.'}
                </Text>
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.exportBtn, gerandoPdf && { opacity: 0.7 }]} 
              onPress={handleExportar}
              disabled={gerandoPdf}
            >
              {gerandoPdf ? (
                <ActivityIndicator color="#FFF" size="small" />
              ) : (
                <>
                  <Ionicons name="download-outline" size={20} color="#FFF" />
                  <Text style={styles.exportText}>Exportar Relatório (PDF)</Text>
                </>
              )}
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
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
  backText: { color: '#E1BEE7', fontWeight: 'bold', marginBottom: 10 },
  title: { color: '#FFF', fontSize: 26, fontWeight: 'bold' },
  subtitle: { color: '#E1BEE7', marginTop: 4 },

  content: { padding: 20, paddingBottom: 40 },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    elevation: 2,
  },
  cardTitle: {
    color: '#333',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  label: { color: '#666' },
  value: { color: '#333', fontWeight: 'bold' },
  valuePrimary: { color: '#7B6CF6', fontWeight: 'bold', fontSize: 16 },
  valueOk: { color: '#43A047' },
  valueErro: { color: '#E53935' },

  bigValue: {
    color: '#5B1E82',
    fontSize: 28,
    fontWeight: 'bold',
  },
  caption: { color: '#666', marginTop: 4 },

  categoriaItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  categoriaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  categoriaNome: { color: '#333', fontWeight: 'bold', fontSize: 15 },
  categoriaTotal: { color: '#5B1E82', fontWeight: 'bold' },
  barBg: {
    height: 6,
    backgroundColor: '#F1F1F5',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#7B6CF6',
    borderRadius: 3,
  },
  categoriaSub: { color: '#666', fontSize: 12, marginTop: 4 },

  emptyCard: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    elevation: 1,
  },
  emptyText: { color: '#666', textAlign: 'center', fontStyle: 'italic' },

  loadingWrap: { paddingTop: 40, alignItems: 'center' },
  analysisRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', padding: 12, borderRadius: 12 },
  analysisText: { flex: 1, marginLeft: 12, color: '#333', fontSize: 13, lineHeight: 18 },
  exportBtn: { backgroundColor: '#5B1E82', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderRadius: 15, marginTop: 10 },
  exportText: { color: '#FFF', fontWeight: 'bold', marginLeft: 8 },
});
