import React, { createContext, useContext, useState, useCallback } from 'react';
import { Snackbar } from 'react-native-paper';
import { View, StyleSheet } from 'react-native';

const FeedbackContext = createContext(null);

export function FeedbackProvider({ children }) {
  const [visivel, setVisivel] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [tipo, setTipo] = useState('info'); // 'info', 'success', 'error'

  const mostrarMensagem = useCallback((msg, t = 'info') => {
    setMensagem(msg);
    setTipo(t);
    setVisivel(true);
  }, []);

  const esconder = () => setVisivel(false);

  const getCor = () => {
    switch (tipo) {
      case 'success': return '#43A047';
      case 'error': return '#E53935';
      default: return '#333';
    }
  };

  return (
    <FeedbackContext.Provider value={{ mostrarMensagem }}>
      {children}
      <Snackbar
        visible={visivel}
        onDismiss={esconder}
        duration={3000}
        style={{ backgroundColor: getCor() }}
        action={{
          label: 'OK',
          onPress: esconder,
        }}
      >
        {mensagem}
      </Snackbar>
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const ctx = useContext(FeedbackContext);
  if (!ctx) throw new Error('useFeedback deve ser usado dentro de FeedbackProvider');
  return ctx;
}
