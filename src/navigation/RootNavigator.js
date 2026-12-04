import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator.js';
import AppNavigator from './AppNavigator.js';
import GuestAppNavigator from './GuestAppNavigator.js';
import { useAuth } from '../contexts/AuthContext.js';

export default function RootNavigator() {
  const { user, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F1F5' }}>
        <ActivityIndicator size="large" color="#7B6CF6" />
      </View>
    );
  }

  let Tree;
  if (!user) Tree = AuthNavigator;
  else if (user.tipo === 'CONVIDADO') Tree = GuestAppNavigator;
  else Tree = AppNavigator;

  return (
    <NavigationContainer>
      <Tree />
    </NavigationContainer>
  );
}
