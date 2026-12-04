import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

import { useAuth } from '../contexts/AuthContext.js';
import { useFeedback } from '../contexts/FeedbackContext.js';
import { getEventoByUsuario } from '../services/EventService.js';
import {
  desvincularParceiro,
  getParceiro,
  vincularParceiro,
} from '../services/PartnerService.js';
import {
  listarNotificacoes,
  marcarTodasLidas,
  removerNotificacao,
} from '../services/NotificationService.js';
import { updatePerfil, alterarSenha, excluirConta } from '../services/AuthService.js';
import { obterMetodosPagamentoPorUsuario, removerMetodoPagamento } from '../services/PaymentService.js';

const ROTULOS_TIPO = {
  NOIVO: 'Noivo',
  NOIVA: 'Noiva',
  CONVIDADO: 'Convidado',
};

const ROTULOS_PLANO = {
  free: 'Gratuito',
  premium: 'Premium',
};

function iniciais(nome) {
  if (!nome) return '?';
  return nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export default function AccountScreen() {
  const navigation = useNavigation();
  const { user, logout, atualizarUsuario } = useAuth();
  const { mostrarMensagem } = useFeedback();
  const [evento, setEvento] = useState(null);
  const [parceiro, setParceiro] = useState(null);
  const [emailParceiro, setEmailParceiro] = useState('');
  const [erroParceiro, setErroParceiro] = useState('');
  const [salvandoParceiro, setSalvandoParceiro] = useState(false);

  const [editandoPerfil, setEditandoPerfil] = useState(false);
  const [nomeEdit, setNomeEdit] = useState(user?.nome || '');
  const [emailEdit, setEmailEdit] = useState(user?.email || '');

  const [alterandoSenha, setAlterandoSenha] = useState(false);
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');

  const [notificacoes, setNotificacoes] = useState([]);
  const [metodosPagamento, setMetodosPagamento] = useState([]);

  const [mostrandoOpcoesPlano, setMostrandoOpcoesPlano] = useState(false);

  const ehNoivo = user?.tipo === 'NOIVO' || user?.tipo === 'NOIVA';

  const recarregar = useCallback(async () => {
    const [ev, pa, nots, pagamentos] = await Promise.all([
      getEventoByUsuario(user.id),
      ehNoivo ? getParceiro(user.id) : Promise.resolve(null),
      listarNotificacoes(user.id, 10),
      obterMetodosPagamentoPorUsuario(user.id),
    ]);
    setEvento(ev);
    setParceiro(pa);
    setNotificacoes(nots || []);
    setMetodosPagamento(pagamentos?.methods || []);
    await marcarTodasLidas(user.id);
  }, [user.id, ehNoivo]);

  const handleRemoverNotif = async (id) => {
    await removerNotificacao(id);
    const nots = await listarNotificacoes(user.id, 10);
    setNotificacoes(nots || []);
    mostrarMensagem('Notificação removida.', 'success');
  };

  const handleSalvarPerfil = async () => {
    if (!nomeEdit.trim() || !emailEdit.trim()) {
      mostrarMensagem('Preencha nome e e-mail.', 'error');
      return;
    }
    const r = await updatePerfil(user.id, { nome: nomeEdit, email: emailEdit });
    if (r.success) {
      mostrarMensagem('Perfil atualizado! Entre novamente para ver as mudanças.', 'success');
      setEditandoPerfil(false);
    } else {
      mostrarMensagem(r.error, 'error');
    }
  };

  const handleAlterarSenha = async () => {
    if (!senhaAtual || !novaSenha) {
      mostrarMensagem('Preencha as senhas.', 'error');
      return;
    }
    const r = await alterarSenha(user.id, senhaAtual, novaSenha);
    if (r.success) {
      mostrarMensagem('Senha alterada com sucesso!', 'success');
      setAlterandoSenha(false);
      setSenhaAtual('');
      setNovaSenha('');
    } else {
      mostrarMensagem(r.error, 'error');
    }
  };

  const handleExcluirConta = () => {
    Alert.alert(
      'Excluir sua conta?',
      'Esta ação é IRREVERSÍVEL. Todos os seus dados, eventos e vínculos serão apagados.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'EXCLUIR TUDO',
          style: 'destructive',
          onPress: async () => {
            await excluirConta(user.id);
            logout();
          },
        },
      ]
    );
  };

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      recarregar().catch(() => {});
      return () => {
        ativo = false;
      };
    }, [recarregar])
  );

  const handleVincular = async () => {
    setErroParceiro('');
    if (!emailParceiro.trim()) {
      setErroParceiro('Informe o e-mail do parceiro(a).');
      return;
    }
    setSalvandoParceiro(true);
    const r = await vincularParceiro(user.id, emailParceiro);
    setSalvandoParceiro(false);
    if (!r.success) {
      setErroParceiro(r.error || 'Nao foi possivel vincular.');
      return;
    }
    setEmailParceiro('');
    await recarregar();
    Alert.alert(
      'Parceiro vinculado',
      `Voce e ${r.parceiro.nome} agora compartilham o mesmo evento.`
    );
  };

  const handleDesvincular = () => {
    Alert.alert(
      'Desvincular parceiro(a)?',
      'Voces deixarao de compartilhar evento, despesas, convidados e tarefas.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Desvincular',
          style: 'destructive',
          onPress: async () => {
            await desvincularParceiro(user.id);
            await recarregar();
          },
        },
      ]
    );
  };

  const handleAlterarPlano = async (plano) => {
    if (!plano || plano === user?.plano) return;
    try {
      const { updatePlano } = await import('../services/AuthService.js');
      const r = await updatePlano(user.id, plano);
      if (r.success) {
        mostrarMensagem('Plano atualizado com sucesso!', 'success');
        if (r.user) await atualizarUsuario(r.user);
        await recarregar();
        setMostrandoOpcoesPlano(false);
      } else {
        mostrarMensagem(r.error || 'Não foi possível alterar o plano.', 'error');
      }
    } catch (e) {
      mostrarMensagem('Erro ao alterar plano: ' + (e?.message || String(e)), 'error');
    }
  };

  const confirmarAlterarPlano = (plano) => {
    if (!plano || plano === user?.plano) return;
    if (plano === 'free') {
      Alert.alert(
        'Mudar para Plano Gratuito?',
        'Ao mudar para o plano Gratuito você poderá adicionar no máximo 50 convidados. Deseja continuar?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Confirmar', style: 'destructive', onPress: () => handleAlterarPlano(plano) },
        ]
      );
      return;
    }
    if (plano === 'premium') {
      if (!metodosPagamento || metodosPagamento.length === 0) {
        Alert.alert(
          'Método de pagamento ausente',
          'Você não possui um método de pagamento cadastrado. Será necessário cadastrar um cartão para assinar o plano Premium. Deseja abrir a tela de pagamento?',
          [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Ir para Pagamento', onPress: () => navigation.navigate('Payment', { setPremiumAfterSave: true }) },
          ]
        );
        return;
      }

      Alert.alert(
        'Mudar para Premium?',
        'Ao migrar para o plano Premium você terá quantidade ilimitada de convidados e acesso aos recursos premium da plataforma. Deseja continuar?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Confirmar', onPress: () => handleAlterarPlano(plano) },
        ]
      );
      return;
    }
  };

  const handleRemoverMetodo = (id) => {
    Alert.alert(
      'Remover método e alterar plano?',
      'Ao remover este método, seu plano será alterado para o Plano Gratuito. Deseja confirmar essa alteração e remover o método?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          style: 'destructive',
          onPress: async () => {
            // remove o método
            const r = await removerMetodoPagamento(id);
            if (!r.success) {
              mostrarMensagem(r.error || 'Falha ao remover método.', 'error');
              return;
            }

            try {
              const { updatePlano } = await import('../services/AuthService.js');
              const res = await updatePlano(user.id, 'free');
              if (res.success) {
                if (res.user) await atualizarUsuario(res.user);
                mostrarMensagem('Método removido e plano alterado para Gratuito.', 'success');
              } else {
                mostrarMensagem(res.error || 'Método removido, mas falha ao alterar plano.', 'warning');
              }
            } catch (e) {
              mostrarMensagem('Método removido, mas erro ao alterar plano: ' + (e?.message || String(e)), 'warning');
            }

            await recarregar();
          },
        },
      ]
    );
  };

  return (
  <SafeAreaView style={styles.container}>
    <ScrollView contentContainerStyle={styles.content}> 
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Conta</Text>
      </View>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{iniciais(user?.nome)}</Text>
          </View>
          {editandoPerfil ? (
            <View style={{ width: '100%', marginTop: 10 }}>
              <TextInput
                style={styles.partnerInput}
                value={nomeEdit}
                onChangeText={setNomeEdit}
                placeholder="Seu nome"
              />
              <TextInput
                style={styles.partnerInput}
                value={emailEdit}
                onChangeText={setEmailEdit}
                placeholder="Seu e-mail"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <View style={styles.rowActions}>
                <TouchableOpacity onPress={() => setEditandoPerfil(false)} style={styles.btnMinor}>
                  <Text style={styles.btnMinorText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleSalvarPerfil} style={styles.btnPrimarySmall}>
                  <Text style={styles.btnTextSmall}>Salvar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <>
              <Text style={styles.name}>{user?.nome || 'Usuário'}</Text>
              <Text style={styles.email}>{user?.email}</Text>
              <TouchableOpacity onPress={() => setEditandoPerfil(true)} style={{ marginTop: 8 }}>
                <Text style={styles.editText}>Editar Perfil</Text>
              </TouchableOpacity>
            </>
          )}
          <View style={styles.chipsRow}>
            <View style={styles.chip}>
              <Text style={styles.chipText}>{ROTULOS_TIPO[user?.tipo] || user?.tipo}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.infoCard]}>
          <Text style={styles.infoLabel}>Assinatura</Text>
          <TouchableOpacity
            style={[styles.linkBtn, { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#7B6CF6', marginTop: 12 }]}
            onPress={() => setMostrandoOpcoesPlano((s) => !s)}
          >
          <Text style={{ color: '#7B6CF6', fontWeight: 'bold', marginBottom: 12 }}>{mostrandoOpcoesPlano ? 'Fechar Opções' : 'Plano Atual'}</Text>
            <View style={styles.chip}>
              <Text style={styles.chipText}>Plano {ROTULOS_PLANO[user?.plano] || user?.plano}</Text>
            </View>
          </TouchableOpacity>

          {mostrandoOpcoesPlano ? (
            <View style={{ marginTop: 12 }}>
              <Text style={[styles.infoLabel, { marginBottom: 8 }]}>Escolha seu plano</Text>
              <View style={{ marginTop: 6 }}>
                <View style={[styles.planCard, user?.plano === 'free' ? styles.planCardActive : null]}>
                  <Text style={styles.planTitle}>Gratuito</Text>
                  <Text style={styles.planDesc}>Plano gratuito com recursos básicos.</Text>
                  <Text style={styles.planPrice}>R$ 0,00</Text>
                  <TouchableOpacity
                    style={styles.selectBtn}
                    onPress={() => confirmarAlterarPlano('free')}
                  >
                    <Text style={user?.plano === 'free' ? styles.planActiveBtnText : styles.selectBtnText}>{user?.plano === 'free' ? 'Ativo' : 'Escolher Gratuito'}</Text>
                  </TouchableOpacity>
                </View>

                <View style={[styles.planCard, user?.plano === 'premium' ? styles.planCardActive : null]}>
                  <Text style={styles.planTitle}>Premium</Text>
                  <Text style={styles.planDesc}>Recursos avançados: convidados ilimitados e funcionalidades premium.</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.planPrice}>R$ 39,99 / mês</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.selectBtn}
                    onPress={() => confirmarAlterarPlano('premium')}
                  >
                    <Text style={user?.plano === 'premium' ? styles.planActiveBtnText : styles.selectBtnText}>{user?.plano === 'premium' ? 'Ativo' : 'Escolher Premium'}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ) : null}
        </View>

        <View style={[styles.infoCard, { marginTop: 16 }]}>
          <Text style={styles.infoLabel}>Evento</Text>
          <Text style={styles.infoValue}>
            {evento?.nome || 'Nenhum evento cadastrado'}
          </Text>
          {evento?.data ? (
            <>
              <Text style={[styles.infoLabel, { marginTop: 12 }]}>Data</Text>
              <Text style={styles.infoValue}>{evento.data}</Text>
            </>
          ) : null}
          {evento?.orcamentoTotal ? (
            <>
              <Text style={[styles.infoLabel, { marginTop: 12 }]}>Orçamento total</Text>
              <Text style={styles.infoValue}>
                R$ {evento.orcamentoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
              </Text>
            </>
          ) : null}
        </View>

        {ehNoivo ? (
          <View style={[styles.infoCard, { marginTop: 16 }]}>
            <Text style={styles.infoLabel}>Parceiro(a)</Text>
            {parceiro ? (
              <>
                <Text style={styles.infoValue}>{parceiro.nome}</Text>
                <Text style={styles.partnerEmail}>{parceiro.email}</Text>
                <Text style={styles.partnerHint}>
                  Voces compartilham evento, despesas, convidados e tarefas.
                </Text>
                <TouchableOpacity
                  style={styles.unlinkBtn}
                  onPress={handleDesvincular}
                >
                  <Text style={styles.unlinkText}>Desvincular</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.partnerHint}>
                  Vincule o(a) noivo(a) pelo e-mail dele(a) para compartilhar o
                  planejamento.
                </Text>
                <TextInput
                  style={styles.partnerInput}
                  placeholder="E-mail do parceiro(a)"
                  placeholderTextColor="#999"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  textContentType="emailAddress"
                  value={emailParceiro}
                  onChangeText={setEmailParceiro}
                />
                {erroParceiro ? (
                  <Text style={styles.partnerError}>{erroParceiro}</Text>
                ) : null}
                <TouchableOpacity
                  style={styles.linkBtn}
                  onPress={handleVincular}
                  disabled={salvandoParceiro}
                >
                  {salvandoParceiro ? (
                    <ActivityIndicator color="#FFF" />
                  ) : (
                    <Text style={styles.linkBtnText}>Vincular parceiro(a)</Text>
                  )}
                </TouchableOpacity>
              </>
            )}
          </View>
        ) : null}

        <View style={[styles.infoCard, { marginTop: 16 }]}>
          <Text style={styles.infoLabel}>Notificações</Text>
          {notificacoes.length === 0 ? (
            <Text style={styles.notifEmpty}>Sem novidades por aqui.</Text>
          ) : (
            notificacoes.map((n) => (
              <View key={n.id} style={styles.notifItem}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.notifMsg}>{n.mensagem}</Text>
                  <Text style={styles.notifDate}>
                    {new Date(n.dataEnvio).toLocaleString('pt-BR')}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => handleRemoverNotif(n.id)}>
                  <Text style={styles.notifClose}>×</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        <View style={[styles.infoCard, { marginTop: 16 }]}>
          <Text style={styles.infoLabel}>Métodos de Pagamento</Text>
          {metodosPagamento.length === 0 ? (
            <Text style={styles.notifEmpty}>Nenhum método cadastrado.</Text>
          ) : (
            metodosPagamento.map((m) => (
              <View key={m.id} style={{ marginBottom: 1 }}>
                <View style={styles.notifItem}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.notifMsg}>{(m.bandeira || '').toUpperCase()} •••• {(m.numero || '').slice(-4)}</Text>
                    <Text style={styles.notifDate}>Validade: {m.validade || '-'}</Text>
                  </View>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 6 }}>
                  <TouchableOpacity onPress={() => navigation.navigate('Payment', { metodo: m, setPremiumAfterSave: false })} style={{ padding: 8, marginRight: 12 }}>
                    <Text style={{ color: '#7B6CF6', fontWeight: 'bold' }}>Alterar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleRemoverMetodo(m.id)} style={{ padding: 8 }}>
                    <Text style={{ color: '#E53935', fontWeight: 'bold' }}>Remover</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
          <View style={{ marginTop: 12 }}>
          </View>
        </View>

        <View style={[styles.infoCard, { marginTop: 16 }]}>
          <Text style={styles.infoLabel}>Segurança</Text>
          {alterandoSenha ? (
            <View style={{ marginTop: 10 }}>
              <TextInput
                style={styles.partnerInput}
                secureTextEntry
                placeholder="Senha atual"
                value={senhaAtual}
                onChangeText={setSenhaAtual}
              />
              <TextInput
                style={styles.partnerInput}
                secureTextEntry
                placeholder="Nova senha (6+ carac.)"
                value={novaSenha}
                onChangeText={setNovaSenha}
              />
              <View style={styles.rowActions}>
                <TouchableOpacity onPress={() => setAlterandoSenha(false)} style={styles.btnMinor}>
                  <Text style={styles.btnMinorText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleAlterarSenha} style={styles.btnPrimarySmall}>
                  <Text style={styles.btnTextSmall}>Alterar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity onPress={() => setAlterandoSenha(true)} style={{ marginTop: 8 }}>
              <Text style={styles.editText}>Alterar Senha</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#FF5252', marginTop: 12 }]}
          onPress={handleExcluirConta}
        >
          <Text style={[styles.logoutText, { color: '#FF5252' }]}>Excluir minha conta permanentemente</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  header: { backgroundColor: '#5B1E82', paddingHorizontal: 25, paddingTop: 55, paddingBottom: 35, borderBottomLeftRadius: 35, borderBottomRightRadius: 35 },
  backText: { color: '#E1BEE7', fontWeight: 'bold', marginBottom: 12 },
  title: { color: '#FFF', fontSize: 30, fontWeight: 'bold' },
  content: {paddingBottom: 40},
  profileCard: {backgroundColor: '#FFF', borderRadius: 25, padding: 28, alignItems: 'center', elevation: 4, marginHorizontal: 20, marginTop: -20, marginBottom: 16},
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: '#EEEAFE', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  avatarText: { color: '#5B1E82', fontSize: 26, fontWeight: 'bold' },
  name: { color: '#333', fontSize: 22, fontWeight: 'bold' },
  email: { color: '#666', marginTop: 6 },
  chipsRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  chip: { backgroundColor: '#EEEAFE', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  chipText: { color: '#5B1E82', fontWeight: 'bold', fontSize: 12 },
  infoCard: { backgroundColor: '#FFF', borderRadius: 25, padding: 28, elevation: 4, marginHorizontal: 20 },
  infoLabel: { color: '#666', fontWeight: 'bold' },
  infoValue: { color: '#333', fontSize: 18, marginTop: 6 },
  logoutButton: { backgroundColor: '#FF5252', padding: 16, borderRadius: 15, alignItems: 'center', marginTop: 24, marginHorizontal: 20 },
  logoutText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  partnerEmail: { color: '#666', marginTop: 4 },
  partnerHint: { color: '#666', marginTop: 8, lineHeight: 18 },
  partnerInput: {
    backgroundColor: '#F1F3F5',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    marginTop: 12,
  },
  planRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  planBtn: { flex: 1, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#DDD', alignItems: 'center', marginRight: 8, backgroundColor: '#FFF' },
  planBtnText: { color: '#333', fontWeight: 'bold' },
  planBtnActive: { backgroundColor: '#7B6CF6', borderColor: '#7B6CF6' },
  planActiveText: { color: '#FFF', fontWeight: 'bold' },
  planDiffRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
  planDiffBox: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: '#F7F7FB', borderWidth: 1, borderColor: '#EEE' },
  planDiffActive: { borderColor: '#7B6CF6', backgroundColor: '#F0E9FF' },
  planDiffTitle: { fontWeight: 'bold', marginBottom: 6, color: '#333' },
  planDiffText: { color: '#555', lineHeight: 18 },
  planCard: { backgroundColor: '#FFF', borderRadius: 12, padding: 14, marginTop: 12, borderWidth: 1, borderColor: '#EEE' },
  planCardActive: { borderColor: '#7B6CF6', backgroundColor: '#FBF6FF' },
  planTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  planDesc: { color: '#666', marginTop: 6 },
  priceRow: { marginTop: 10 },
  planPrice: { color: '#333', fontWeight: 'bold', marginTop: 8 },
  planPriceSmall: { color: '#666', marginTop: 4, fontSize: 13 },
  selectBtn: { marginTop: 12, padding: 12, borderRadius: 10, backgroundColor: '#7B6CF6', alignItems: 'center' },
  selectBtnText: { color: '#FFF', fontWeight: 'bold' },
  planActiveBtnText: { color: '#FFF', fontWeight: 'bold' },
  partnerError: { color: '#E53935', marginTop: 8, fontWeight: 'bold' },
  linkBtn: {
    backgroundColor: '#7B6CF6',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  linkBtnText: { color: '#FFF', fontWeight: 'bold' },
  unlinkBtn: {
    borderWidth: 1,
    borderColor: '#E53935',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  unlinkText: { color: '#E53935', fontWeight: 'bold' },
  notifEmpty: { color: '#999', fontStyle: 'italic', marginTop: 8 },
  notifItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  notifMsg: { color: '#333', fontSize: 14 },
  editText: { color: '#7B6CF6', fontWeight: 'bold', fontSize: 14 },
  rowActions: { flexDirection: 'row', gap: 10, marginTop: 10 },
  btnMinor: { flex: 1, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#DDD', alignItems: 'center' },
  btnMinorText: { color: '#666', fontWeight: 'bold' },
  btnPrimarySmall: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: '#7B6CF6', alignItems: 'center' },
  btnTextSmall: { color: '#FFF', fontWeight: 'bold' },
});
