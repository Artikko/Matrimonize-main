import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome5 } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext.js';
import { useFeedback } from '../contexts/FeedbackContext.js';
import { cpfValido, detectarBandeiraCartao, numeroCartaoValido } from '../utils/validators.js';
import { salvarMetodoPagamento, atualizarMetodoPagamento } from '../services/PaymentService.js';

const ROTULOS_PLANO = {
  free: 'Gratuito',
  premium: 'Premium',
};

export default function PaymentScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { pendingRegistration, setPremiumAfterSave } = route.params || {};
  const metodo = route.params?.metodo;
  const { cadastrar, user, atualizarUsuario } = useAuth();
  const { mostrarMensagem } = useFeedback();
  const [processing, setProcessing] = useState(false);
  const [bandeira, setBandeira] = useState('visa');
  const [numero, setNumero] = useState('');
  const [validade, setValidade] = useState('');
  const [cvv, setCvv] = useState('');
  const [cpfTitular, setCpfTitular] = useState('');

  const onlyDigits = (s) => (s || '').replace(/\D+/g, '');

  const formatCard = (text) => {
    const digits = onlyDigits(text).slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatValid = (text) => {
    const digits = onlyDigits(text).slice(0, 4);
    if (digits.length <= 2) return digits;
    return digits.slice(0, 2) + '/' + digits.slice(2);
  };

  const formatCPF = (text) => {
    const d = onlyDigits(text).slice(0, 11);
    if (d.length <= 3) return d;
    if (d.length <= 6) return d.slice(0, 3) + '.' + d.slice(3);
    if (d.length <= 9) return d.slice(0, 3) + '.' + d.slice(3, 6) + '.' + d.slice(6);
    return d.slice(0, 3) + '.' + d.slice(3, 6) + '.' + d.slice(6, 9) + '-' + d.slice(9);
  };

  const validateAll = () => {
    if (!numeroCartaoValido(numero)) {
      mostrarMensagem('Número do cartão inválido.', 'error');
      return false;
    }
    const mmyy = onlyDigits(validade);
    if (mmyy.length !== 4) {
      mostrarMensagem('Validade inválida. Use MM/AA.', 'error');
      return false;
    }
    const mm = parseInt(mmyy.slice(0, 2), 10);
    if (!(mm >= 1 && mm <= 12)) {
      mostrarMensagem('Mês inválido na validade.', 'error');
      return false;
    }
    if (!/^\d{3}$/.test(cvv)) {
      mostrarMensagem('CVV deve ter 3 dígitos.', 'error');
      return false;
    }
    if (!cpfValido(cpfTitular)) {
      mostrarMensagem('CPF inválido. Verifique o número digitado.', 'error');
      return false;
    }
    return true;
  };

  React.useEffect(() => {
    if (metodo) {
      setBandeira(metodo.bandeira || 'visa');
      setNumero(formatCard(metodo.numero || ''));
      setValidade(formatValid(metodo.validade || ''));
      setCvv(metodo.cvv ? onlyDigits(metodo.cvv).slice(0, 3) : '');
      setCpfTitular(formatCPF(metodo.cpfTitular || ''));
    }
  }, [metodo]);

  const handlePayAndRegister = async () => {
    if (!numero.trim() || !validade.trim() || !cvv.trim() || !cpfTitular.trim()) {
      mostrarMensagem('Preencha todos os dados do cartão.', 'error');
      return;
    }

    if (!validateAll()) return;

    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1200));

    if (pendingRegistration) {
      const resultado = await cadastrar(pendingRegistration);
      if (!resultado.success) {
        setProcessing(false);
        mostrarMensagem(resultado.error || 'Falha ao concluir cadastro.', 'error');
        return;
      }

      const userId = resultado.userId;
      const saved = await salvarMetodoPagamento(userId, {
        bandeira,
        numero,
        validade,
        cvv,
        cpfTitular,
      });
      setProcessing(false);
      if (!saved.success) {
        mostrarMensagem('Cadastro concluído, mas falha ao salvar método de pagamento.', 'warning');
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        return;
      }

      mostrarMensagem('Cadastro e pagamento concluídos! Faça login para continuar.', 'success');
      navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
      return;
    }

    if (metodo && metodo.id && !pendingRegistration && !setPremiumAfterSave) {
      const up = await atualizarMetodoPagamento(metodo.id, {
        bandeira,
        numero,
        validade,
        cvv,
        cpfTitular,
      });
      setProcessing(false);
      if (up.success) {
        mostrarMensagem('Método atualizado com sucesso.', 'success');
        navigation.navigate('Account');
        return;
      }
      mostrarMensagem(up.error || 'Falha ao atualizar método.', 'error');
      return;
    }

    if (setPremiumAfterSave) {
      if (!user || !user.id) {
        setProcessing(false);
        mostrarMensagem('Usuário não identificado. Faça login novamente.', 'error');
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        return;
      }

      const saved = await salvarMetodoPagamento(user.id, {
        bandeira,
        numero,
        validade,
        cvv,
        cpfTitular,
      });
      if (!saved.success) {
        setProcessing(false);
        mostrarMensagem(saved.error || 'Falha ao salvar método de pagamento.', 'error');
        return;
      }

      try {
        const { updatePlano } = await import('../services/AuthService.js');
        const r = await updatePlano(user.id, 'premium');
        setProcessing(false);
        if (r.success) {
          if (r.user) await atualizarUsuario(r.user);
          mostrarMensagem('Plano Premium ativado!', 'success');
          navigation.navigate('Account');
          return;
        }
        mostrarMensagem(r.error || 'Falha ao ativar plano.', 'error');
        return;
      } catch (e) {
        setProcessing(false);
        mostrarMensagem('Erro ao ativar plano: ' + (e?.message || String(e)), 'error');
        return;
      }
    }

    if (!pendingRegistration && !setPremiumAfterSave && !metodo) {
      if (!user || !user.id) {
        setProcessing(false);
        mostrarMensagem('Usuário não identificado. Faça login.', 'error');
        return;
      }
      const saved = await salvarMetodoPagamento(user.id, { bandeira, numero, validade, cvv, cpfTitular });
      setProcessing(false);
      if (saved.success) {
        mostrarMensagem('Método salvo com sucesso.', 'success');
        navigation.navigate('Account');
        return;
      }
      mostrarMensagem(saved.error || 'Falha ao salvar método.', 'error');
      return;
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Pagamento</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Resumo do Pedido</Text>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Plano: </Text>
            {(() => {
              const chave = pendingRegistration?.plano || (setPremiumAfterSave ? 'premium' : user?.plano);
              return chave ? (ROTULOS_PLANO[chave] || chave) : '-';
            })()}
          </Text>
          <Text style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Nome: </Text>
            {pendingRegistration?.nome || user?.nome || '-'}
          </Text>
          <Text style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>E-mail: </Text>
            {pendingRegistration?.email || user?.email || '-'}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Dados do Cartão</Text>
        
        <Text style={styles.label}>Bandeira</Text>
        <View style={styles.brandRow}>
          <TouchableOpacity
            style={[styles.brandBtn, bandeira === 'visa' && styles.brandBtnActive]}
            onPress={() => setBandeira('visa')}
          >
            <FontAwesome5 
              name="cc-visa" 
              size={20} 
              color={bandeira === 'visa' ? '#FFF' : '#1434CB'} 
            />
            <Text style={bandeira === 'visa' ? styles.brandTextActive : styles.brandText}>VISA</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.brandBtn, bandeira === 'mastercard' && styles.brandBtnActive]}
            onPress={() => setBandeira('mastercard')}
          >
            <FontAwesome5 
              name="cc-mastercard" 
              size={20} 
              color={bandeira === 'mastercard' ? '#FFF' : '#EB001B'} 
            />
            <Text style={bandeira === 'mastercard' ? styles.brandTextActive : styles.brandText}>Mastercard</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Número do Cartão</Text>
        <TextInput
          style={styles.input}
          placeholder="0000 0000 0000 0000"
          keyboardType="number-pad"
          value={numero}
          onChangeText={(t) => {
            const formatted = formatCard(t);
            setNumero(formatted);
            const detected = detectarBandeiraCartao(formatted);
            if (detected) {
              setBandeira(detected);
            }
          }}
          maxLength={23} 
          placeholderTextColor="#999"
        />

        <View style={styles.rowInputs}>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Validade</Text>
            <TextInput
              style={styles.input}
              placeholder="MM/AA"
              keyboardType="number-pad"
              value={validade}
              onChangeText={(t) => setValidade(formatValid(t))}
              maxLength={5}
              placeholderTextColor="#999"
            />
          </View>
          <View style={styles.halfInput}>
            <Text style={styles.label}>CVV</Text>
            <TextInput
              style={styles.input}
              placeholder="000"
              keyboardType="number-pad"
              value={cvv}
              onChangeText={(t) => setCvv(onlyDigits(t).slice(0, 3))}
              maxLength={3}
              placeholderTextColor="#999"
            />
          </View>
        </View>

        <Text style={styles.label}>CPF do Titular</Text>
        <TextInput
          style={styles.input}
          placeholder="000.000.000-00"
          keyboardType="number-pad"
          value={cpfTitular}
          onChangeText={(t) => setCpfTitular(formatCPF(t))}
          maxLength={14}
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.btnPrimary} onPress={handlePayAndRegister} disabled={processing}>
          {processing ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.btnText}>
              {pendingRegistration ? 'Pagar e Concluir Cadastro' : setPremiumAfterSave ? 'Salvar e Ativar Premium' : 'Salvar Método'}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  content: { flexGrow: 1 },
  header: { backgroundColor: '#5B1E82', paddingHorizontal: 25, paddingTop: 55, paddingBottom: 35, borderBottomLeftRadius: 35, borderBottomRightRadius: 35 },
  backText: { color: '#E1BEE7', fontWeight: 'bold', marginBottom: 12 },
  title: { color: '#FFF', fontSize: 30, fontWeight: 'bold' },
  card: { backgroundColor: '#FFF', margin: 20, padding: 25, borderRadius: 25, elevation: 5, marginTop: -20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#5B1E82', marginBottom: 12, marginTop: 16 },
  summaryBox: { backgroundColor: '#F5F5F5', padding: 15, borderRadius: 12, marginBottom: 20, borderLeftWidth: 4, borderLeftColor: '#7B6CF6' },
  summaryItem: { color: '#333', marginTop: 6, lineHeight: 20 },
  summaryLabel: { fontWeight: 'bold', color: '#5B1E82' },
  label: { fontSize: 14, fontWeight: 'bold', color: '#666', marginBottom: 8, marginTop: 12 },
  brandRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  brandBtn: { flex: 1, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#DDD', backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', gap: 8 },
  brandBtnActive: { backgroundColor: '#7B6CF6', borderColor: '#7B6CF6' },
  brandText: { color: '#333', fontWeight: 'bold', fontSize: 13 },
  brandTextActive: { color: '#FFF', fontWeight: 'bold', fontSize: 13 },
  input: { backgroundColor: '#F1F3F5', padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#EEE', fontSize: 14, color: '#333' },
  rowInputs: { flexDirection: 'row', gap: 12 },
  halfInput: { flex: 1 },
  btnPrimary: { backgroundColor: '#7B6CF6', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 24, elevation: 3 },
  btnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});
