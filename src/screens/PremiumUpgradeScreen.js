import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext.js';
import { useFeedback } from '../contexts/FeedbackContext.js';

export default function PremiumUpgradeScreen() {
  const navigation = useNavigation();
  const { mostrarMensagem } = useFeedback();

  const planos = [
    {
      titulo: 'Plano Gratuito',
      preco: 'Grátis',
      itens: ['Até 50 convidados', 'Acesso básico'],
      atual: true,
    },
    {
      titulo: 'Matrimonize Premium',
      preco: 'R$ 49,90 / único',
      itens: [
        'Convidados ilimitados',
        'Exportação de relatórios PDF',
        'Sincronização com parceiro',
        'Painel visual avançado',
      ],
      destaque: true,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Matrimonize Premium</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.intro}>
          Leve a organização do seu casamento para o próximo nível com recursos exclusivos.
        </Text>

        {planos.map((p, i) => (
          <View key={i} style={[styles.card, p.destaque && styles.cardDestaque]}>
            {p.destaque && (
              <View style={styles.destaqueBadge}>
                <Text style={styles.destaqueText}>RECOMENDADO</Text>
              </View>
            )}
            <Text style={[styles.cardTitulo, p.destaque && styles.cardTituloDestaque]}>
              {p.titulo}
            </Text>
            <Text style={styles.preco}>{p.preco}</Text>
            
            <View style={styles.divider} />

            {p.itens.map((item, j) => (
              <View key={j} style={styles.itemRow}>
                <Ionicons name="checkmark-circle" size={20} color={p.destaque ? '#7B6CF6' : '#999'} />
                <Text style={styles.itemText}>{item}</Text>
              </View>
            ))}

            {p.atual ? (
              <View style={styles.atualBtn}>
                <Text style={styles.atualBtnText}>Seu plano atual</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.buyBtn}
                onPress={() => mostrarMensagem('Funcionalidade de pagamento simulada no MVP!', 'success')}
              >
                <Text style={styles.buyBtnText}>Fazer Upgrade Agora</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}

        <Text style={styles.footerText}>
          Pagamento único. Acesso vitalício ao evento.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  header: { backgroundColor: '#5B1E82', paddingHorizontal: 20, paddingTop: 55, paddingBottom: 30, alignItems: 'center' },
  backBtn: { position: 'absolute', left: 20, top: 55 },
  title: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  content: { padding: 20 },
  intro: { textAlign: 'center', color: '#666', marginBottom: 25, fontSize: 16, lineHeight: 22 },
  card: { backgroundColor: '#FFF', borderRadius: 25, padding: 25, marginBottom: 20, elevation: 4 },
  cardDestaque: { borderWidth: 2, borderColor: '#7B6CF6' },
  destaqueBadge: { backgroundColor: '#7B6CF6', alignSelf: 'center', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20, position: 'absolute', top: -15 },
  destaqueText: { color: '#FFF', fontSize: 11, fontWeight: 'bold' },
  cardTitulo: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  cardTituloDestaque: { color: '#5B1E82' },
  preco: { fontSize: 18, color: '#7B6CF6', fontWeight: 'bold', marginTop: 5 },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 20 },
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  itemText: { color: '#666', marginLeft: 10, fontSize: 14 },
  atualBtn: { backgroundColor: '#F1F1F5', padding: 16, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  atualBtnText: { color: '#999', fontWeight: 'bold' },
  buyBtn: { backgroundColor: '#7B6CF6', padding: 16, borderRadius: 15, alignItems: 'center', marginTop: 10 },
  buyBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  footerText: { textAlign: 'center', color: '#999', fontSize: 12, marginTop: 10, marginBottom: 30 },
});
