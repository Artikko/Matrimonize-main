import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import DashboardScreen from '../screens/DashboardScreen.js';
import NotificationsScreen from '../screens/NotificationsScreen.js';
import PremiumUpgradeScreen from '../screens/PremiumUpgradeScreen.js';
import GuestsScreen from '../screens/GuestsScreen.js';
import AddGuestScreen from '../screens/AddGuestScreen.js';
import TablesScreen from '../screens/TablesScreen.js';
import BudgetScreen from '../screens/BudgetScreen.js';
import AccountScreen from '../screens/AccountScreen.js';
import PaymentScreen from '../screens/PaymentScreen.js';
import TasksScreen from '../screens/TasksScreen.js';
import WeddingPanelScreen from '../screens/WeddingPanelScreen.js';
import QuickAddScreen from '../screens/QuickAddScreen.js';
import FinancialReportScreen from '../screens/FinancialReportScreen.js';
import AdminGiftScreen from '../screens/AdminGiftScreen.js'; // Importando a nova tela de Admin

const Tab = createBottomTabNavigator();
const ConvidadosStack = createStackNavigator();
const HomeStack = createStackNavigator();
const FinancasStack = createStackNavigator();
const TarefasStack = createStackNavigator();

function ConvidadosNavigator() {
  return (
    <ConvidadosStack.Navigator screenOptions={{ headerShown: false }}>
      <ConvidadosStack.Screen name="ConvidadosLista" component={GuestsScreen} />
      <ConvidadosStack.Screen name="AddGuest" component={AddGuestScreen} />
      <ConvidadosStack.Screen name="Tables" component={TablesScreen} />
    </ConvidadosStack.Navigator>
  );
}

function HomeNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="DashboardHome" component={DashboardScreen} />
      <HomeStack.Screen name="Notifications" component={NotificationsScreen} />
      <HomeStack.Screen name="PremiumUpgrade" component={PremiumUpgradeScreen} options={{ presentation: 'modal' }} />
      <HomeStack.Screen name="Account" component={AccountScreen} />
      <HomeStack.Screen name="Payment" component={PaymentScreen} />
      <HomeStack.Screen name="WeddingPanel" component={WeddingPanelScreen} />
      {/* Nova rota registrada para bater com o clique do botão no Dashboard */}
      <HomeStack.Screen name="AdminGifts" component={AdminGiftScreen} /> 
    </HomeStack.Navigator>
  );
}

function FinancasNavigator() {
  return (
    <FinancasStack.Navigator screenOptions={{ headerShown: false }}>
      <FinancasStack.Screen name="Orcamento" component={BudgetScreen} />
      <FinancasStack.Screen name="Relatorio" component={FinancialReportScreen} />
    </FinancasStack.Navigator>
  );
}

function TarefasNavigator() {
  return (
    <TarefasStack.Navigator screenOptions={{ headerShown: false }}>
      <TarefasStack.Screen name="TarefasLista" component={TasksScreen} />
    </TarefasStack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#7B6CF6',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { paddingBottom: 6, paddingTop: 6, height: 64 },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: 'home-outline',
            Convidados: 'people-outline',
            Adicionar: 'add-circle',
            Financas: 'wallet-outline',
            Tarefas: 'checkbox-outline',
          };
          return <Ionicons name={icons[route.name] || 'ellipse'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeNavigator} options={{ title: 'Início' }} />
      <Tab.Screen name="Convidados" component={ConvidadosNavigator} />
      <Tab.Screen name="Adicionar" component={QuickAddScreen} />
      <Tab.Screen name="Financas" component={FinancasNavigator} options={{ title: 'Finanças' }} />
      <Tab.Screen name="Tarefas" component={TarefasNavigator} />
    </Tab.Navigator>
  );
}