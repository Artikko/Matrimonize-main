// src/screens/GiftListScreen.js
import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { INITIAL_GIFTS } from '../services/GiftsData.js'; // Conflito limpo e resolvido!

export default function GiftListScreen({ onVoltar }) {
  const [presentes, setPresentes] = useState(INITIAL_GIFTS);

  const toggleReservar = (id) => {
    setPresentes((presentesAtuais) =>
      presentesAtuais.map((item) =>
        item.id === id ? { ...item, reservado: !item.reservado } : item
      )
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.cardGift} 
      onPress={() => toggleReservar(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.giftInfo}>
        <Text style={styles.giftName}>{item.nome}</Text>
        <Text style={styles.giftCategory}>{item.categoria}</Text>
      </View>
      
      <View style={[styles.badge, item.reservado ? styles.badgeReserved : styles.badgeAvailable]}>
        <Text style={item.reservado ? styles.badgeTextReserved : styles.badgeTextAvailable}>
          {item.reservado ? 'Reservado' : 'Disponível'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.purpleHeader}>
        <Text style={styles.logoText}>Lista de Presentes</Text>
        <Text style={styles.tagline}>Ajude os noivos a realizarem esse sonho</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Presentes Sugeridos</Text>
        
        <FlatList
          data={presentes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />

        {onVoltar && (
          <TouchableOpacity style={styles.btnVoltar} onPress={onVoltar}>
            <Text style={styles.btnVoltarText}>Voltar para o Painel</Text>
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
    padding: 50, 
    alignItems: 'center', 
    borderBottomLeftRadius: 40, 
    borderBottomRightRadius: 40 
  },
  logoText: { color: '#FFF', fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  tagline: { color: '#E1BEE7', fontSize: 13, marginTop: 5, textAlign: 'center' },
  content: { flex: 1, padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  listContainer: { paddingBottom: 20 },
  
  cardGift: { 
    backgroundColor: '#FFF', 
    padding: 16, 
    borderRadius: 15, 
    marginBottom: 12, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  giftInfo: { flex: 1, paddingRight: 10 },
  giftName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  giftCategory: { fontSize: 13, color: '#777', marginTop: 3 },
  
  badge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  badgeAvailable: { backgroundColor: '#E8F5E9' },
  badgeReserved: { backgroundColor: '#FFEBEE' },
  badgeTextAvailable: { color: '#2E7D32', fontSize: 12, fontWeight: 'bold' },
  badgeTextReserved: { color: '#C62828', fontSize: 12, fontWeight: 'bold' },

  btnVoltar: { 
    backgroundColor: '#FFF', 
    padding: 16, 
    borderRadius: 15, 
    alignItems: 'center', 
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#5B1E82'
  },
  btnVoltarText: { color: '#5B1E82', fontSize: 16, fontWeight: 'bold' },
});