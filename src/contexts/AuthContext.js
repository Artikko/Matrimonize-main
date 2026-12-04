import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import * as AuthService from '../services/AuthService.js';

const AuthContext = createContext(null);
const SESSION_KEY = '@matrimonize:session';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;
    AsyncStorage.getItem(SESSION_KEY)
      .then((raw) => {
        if (!ativo || !raw) return;
        try {
          setUser(JSON.parse(raw));
        } catch {
          // sessao corrompida — ignorar
        }
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  const persistir = async (u) => {
    if (u) {
      await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(u));
    } else {
      await AsyncStorage.removeItem(SESSION_KEY);
    }
  };

  const login = async (email, senha) => {
    const result = await AuthService.login(email, senha);
    if (result.success) {
      setUser(result.user);
      await persistir(result.user);
    }
    return result;
  };

  const cadastrar = async ({ nome, email, senha, tipo, plano, codigoConvite }) => {
    const result = await AuthService.cadastrar({
      nome,
      email,
      senha,
      tipo,
      plano,
      codigoConvite,
    });
    if (result.success) {
      const loginResult = await AuthService.login(email, senha);
      if (loginResult.success) {
        setUser(loginResult.user);
        await persistir(loginResult.user);
      }
    }
    return result;
  };

  const logout = async () => {
    setUser(null);
    await persistir(null);
  };

  const atualizarUsuario = async (u) => {
    setUser(u);
    await persistir(u);
  };

  return (
    <AuthContext.Provider value={{ user, carregando, login, logout, cadastrar, atualizarUsuario }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
}
