// src/screens/AdminGiftScreen.js
import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { INITIAL_GIFTS } from '../services/GiftsData';

export default function AdminGiftScreen({ onVoltar }) {
  const [presentes, setPresentes] = useState(INITIAL_GIFTS);
  const [novoNome, setNovoNome] = useState('');
  const [novaCategoria, setNovaCategoria] = useState('');

  // Função para adicionar um novo presente na lista dos noivos
  const adicionarPresente = () => {
    if (!novoNome.trim() || !novaCategoria.trim()) return;

    const novoItem = {
      id: Math.random().toString(),
      nome: novoNome,
      categoria: novaCategoria,
      reservado: false,
      reservadoPor: null,
    };

    setPresentes([novoItem, ...presentes]);
    setNovoNome('');
    setNovaCategoria('');
  };

  // Função para deletar um presente da lista
  const deletarPresente = (id) => {
    setPresentes(presentes.filter((item) => item.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={styles.cardGift}>
      <View style={styles.giftInfo}>
        <Text style={styles.giftName}>{item.nome}</Text>
        <Text style={styles.giftCategory}>{item.categoria}</Text>
        
        {/* Mostra quem reservou se o item não estiver disponível */}
        {item.reservado ? (
          <Text style={styles.txtReservadoPor}>
            🎁 Escolhido por: <Text style={styles.destaqueNome}>{item.reservadoPor}</Text>
          </Text>
        ) : (
          <Text style={styles.txtDisponivel}>✨ Ainda disponível</Text>
        )}
      </View>

      {/* Botão de Excluir Item */}
      <TouchableOpacity 
        style={styles.btnDeletar} 
        onPress={() => deletarPresente(item.id)}
      >
        <Text style={styles.btnDeletarText}>❌</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.purpleHeader}>
        <Text style={styles.logoText}>Painel do Casal</Text>
        <Text style={styles.tagline}>Gerencie a sua Lista de Presentes</Text>
      </View>

      <View style={styles.content}>
        {/* Formulário para adicionar novos itens */}
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Cadastrar Novo Presente</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Geladeira Frost Free"
            value={novoNome}
            onChangeText={setNovoNome}
          />
          <TextInput
            style={styles.input}
            placeholder="Ex: Eletrodomésticos"
            value={novaCategoria}
            onChangeText={setNovaCategoria}
          />
          <TouchableOpacity style={styles.btnAdicionar} onPress={adicionarPresente}>
            <Text style={styles.btnAdicionarText}>+ Adicionar à Lista</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Presentes Cadastrados ({presentes.length})</Text>
        
        <FlatList
          data={presentes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />

        {onVoltar && (
          <TouchableOpacity style={styles.btnVoltar} onPress={onVoltar}>
            <Text style={styles.btnVoltarText}>Voltar para o Menu</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  purpleHeader: { 
    backgroundColor: '#5B1E82', 
    padding: 40, 
    alignItems: 'center', 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30 
  },
  logoText: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  tagline: { color: '#E1BEE7', fontSize: 13, marginTop: 5 },
  content: { flex: 1, padding: 20 },
  
  formContainer: { 
    backgroundColor: '#FFF', 
    padding: 16, 
    borderRadius: 15, 
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  formTitle: { fontSize: 15, fontWeight: 'bold', color: '#5B1E82', marginBottom: 10 },
  input: { 
    backgroundColor: '#F1F3F5', 
    padding: 10, 
    borderRadius: 8, 
    marginBottom: 10,
    fontSize: 14 
  },
  btnAdicionar: { 
    backgroundColor: '#5B1E82', 
    padding: 12, 
    borderRadius: 8, 
    alignItems: 'center' 
  },
  btnAdicionarText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  listContainer: { paddingBottom: 10 },
  
  cardGift: { 
    backgroundColor: '#FFF', 
    padding: 14, 
    borderRadius: 12, 
    marginBottom: 10, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    elevation: 1,
  },
  giftInfo: { flex: 1, paddingRight: 10 },
  giftName: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  giftCategory: { fontSize: 12, color: '#777', marginTop: 2 },
  txtReservadoPor: { fontSize: 12, color: '#C62828', fontWeight: 'bold', marginTop: 6 },
  destaqueNome: { color: '#B71C1C', textDecorationLine: 'underline' },
  txtDisponivel: { fontSize: 12, color: '#2E7D32', marginTop: 6, fontWeight: '500' },
  
  btnDeletar: { padding: 10 },
  btnDeletarText: { fontSize: 16 },

  btnVoltar: { 
    backgroundColor: '#FFF', 
    padding: 14, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 5,
    borderWidth: 1.5,
    borderColor: '#5B1E82'
  },
  btnVoltarText: { color: '#5B1E82', fontSize: 15, fontWeight: 'bold' },
});