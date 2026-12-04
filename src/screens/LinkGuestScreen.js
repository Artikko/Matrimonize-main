import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { useAuth } from '../contexts/AuthContext.js';
import { vincularPorCodigo } from '../services/GuestService.js';
import styles from './LinkGuestScreen.styles.js';

export default function LinkGuestScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();

  const [codigo, setCodigo] = useState('');
  const [erro, setErro] = useState('');
  const [vinculando, setVinculando] = useState(false);

  const vincular = async () => {
    if (vinculando) return;
    setErro('');
    const codigoNormalizado = codigo.trim().toUpperCase();
    if (!codigoNormalizado) {
      setErro('Informe o código do convite.');
      return;
    }

    setVinculando(true);
    const resultado = await vincularPorCodigo(codigoNormalizado, user.id);
    setVinculando(false);
    if (!resultado.success) {
      setErro(resultado.error || 'Não foi possível vincular.');
      return;
    }

    Alert.alert(
      'Convite vinculado',
      `Você foi vinculado como ${resultado.nome}.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Vincular convite</Text>
        <Text style={styles.subtitle}>
          Use o código enviado pelos noivos para acessar seu convite.
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Código do convite</Text>
        <View style={styles.card}>
          <TextInput
            style={styles.codeInput}
            placeholder="ABC123"
            autoCapitalize="characters"
            placeholderTextColor="#999"
            value={codigo}
            onChangeText={(t) => setCodigo(t.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
          />
          {erro ? <Text style={styles.errorText}>{erro}</Text> : null}
          <TouchableOpacity
            style={styles.pickerBtn}
            onPress={vincular}
            disabled={vinculando}
          >
            {vinculando ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.pickerBtnText}>Vincular convite</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
