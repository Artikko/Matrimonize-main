import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const PALETA_SUGESTAO = [
  // Brancos / pasteis
  '#FFFFFF', '#F8F4F0', '#F5E6E8', '#FBE3D9',
  // Roses / nudes
  '#E8C8C8', '#D4A5A5', '#C28B8B', '#9C5C5C',
  // Roxos / lilas (paleta oficial)
  '#EEEAFE', '#B8A9D9', '#7B6CF6', '#5B1E82',
  // Azuis suaves
  '#D7E3EC', '#8AA3B8', '#5F7C8C', '#3E5A6F',
  // Verdes sage
  '#DCE6D2', '#B7C9A8', '#889B6E', '#5C7144',
  // Champagne / dourados
  '#F0E0B8', '#D9BD7E', '#C9A961', '#9C7C30',
  // Vinho / burgundy
  '#A04050', '#722F37', '#4A1E2D', '#1A1A1A',
];

function isHexValido(hex) {
  return /^#?[0-9A-Fa-f]{6}$/.test(String(hex || '').trim());
}

function normalizarHex(hex) {
  if (!hex) return '';
  const trimmed = String(hex).trim().toUpperCase();
  return trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
}

export default function ColorPicker({ valor, onChange, paleta = PALETA_SUGESTAO }) {
  const [hex, setHex] = useState(valor || '');
  const corNormalizada = isHexValido(hex) ? normalizarHex(hex) : null;

  const aplicar = (cor) => {
    setHex(cor);
    onChange(cor);
  };

  const onTextChange = (texto) => {
    setHex(texto);
    if (isHexValido(texto)) onChange(normalizarHex(texto));
  };

  return (
    <View style={styles.container}>
      <View style={styles.previewRow}>
        <View
          style={[
            styles.preview,
            { backgroundColor: corNormalizada || '#FFF' },
            !corNormalizada && styles.previewVazio,
          ]}
        >
          {!corNormalizada ? (
            <Text style={styles.previewVazioText}>?</Text>
          ) : null}
        </View>
        <TextInput
          style={styles.input}
          placeholder="#RRGGBB"
          autoCapitalize="characters"
          maxLength={7}
          value={hex}
          onChangeText={onTextChange}
        />
      </View>

      <Text style={styles.titulo}>Sugestões</Text>
      <View style={styles.gridContainer}>
        {paleta.map((cor) => {
          const ativo = corNormalizada === cor.toUpperCase();
          return (
            <TouchableOpacity
              key={cor}
              style={[
                styles.swatch,
                { backgroundColor: cor },
                ativo && styles.swatchAtivo,
              ]}
              onPress={() => aplicar(cor)}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 4 },
  previewRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  preview: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#DDD',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewVazio: { backgroundColor: '#F1F1F5', borderStyle: 'dashed' },
  previewVazioText: { color: '#999', fontSize: 24, fontWeight: 'bold' },
  input: {
    flex: 1,
    backgroundColor: '#F1F3F5',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  titulo: { color: '#666', fontSize: 12, fontWeight: 'bold', marginBottom: 8 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  swatchAtivo: {
    borderWidth: 3,
    borderColor: '#6451FF',
  },
});
