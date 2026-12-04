// src/navigation/GuestAppNavigator.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import MyEventsScreen from '../screens/MyEventsScreen.js';
import LinkGuestScreen from '../screens/LinkGuestScreen.js';
import GuestEventDetailScreen from '../screens/GuestEventDetailScreen.js';
import AccountScreen from '../screens/AccountScreen.js';
import GiftListScreen from '../screens/GiftListScreen.js'; // 1. Importa a nova tela de presentes

const Stack = createStackNavigator();

export default function GuestAppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MeusEventos" component={MyEventsScreen} />
      <Stack.Screen name="VincularEvento" component={LinkGuestScreen} />
      <Stack.Screen name="DetalheEvento" component={GuestEventDetailScreen} />
      <Stack.Screen name="Account" component={AccountScreen} />
      
      {/* 2. Declara a rota da lista de presentes injetando a ação de voltar nativa */}
      <Stack.Screen name="ListaPresentes">
        {(props) => (
          <GiftListScreen 
            {...props} 
            onVoltar={() => props.navigation.goBack()} 
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}