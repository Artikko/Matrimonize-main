import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from '../screens/LoginScreen.js';
import CadastroScreen from '../screens/CadastroScreen.js';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen.js';
import CodeVerificationScreen from '../screens/CodeVerificationScreen.js';
import NewPasswordScreen from '../screens/NewPasswordScreen.js';
import PaymentScreen from '../screens/PaymentScreen.js';

const Stack = createStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login">
        {({ navigation }) => (
          <LoginScreen
            onIrParaCadastro={() => navigation.navigate('Cadastro')}
            onForgotPassword={() => navigation.navigate('ForgotPassword')}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Cadastro">
        {({ navigation }) => (
          <CadastroScreen onVoltar={() => navigation.navigate('Login')} />
        )}
      </Stack.Screen>

      <Stack.Screen name="ForgotPassword">
        {({ navigation }) => (
          <ForgotPasswordScreen
            onVoltar={() => navigation.navigate('Login')}
            onCodigoEnviado={(email) =>
              navigation.navigate('CodeVerification', { email })
            }
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="CodeVerification">
        {({ navigation, route }) => (
          <CodeVerificationScreen
            email={route.params?.email}
            onVoltar={() => navigation.goBack()}
            onCodigoValido={(codigo) =>
              navigation.navigate('NewPassword', {
                email: route.params?.email,
                codigo,
              })
            }
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="NewPassword">
        {({ navigation, route }) => (
          <NewPasswordScreen
            email={route.params?.email}
            codigo={route.params?.codigo}
            onVoltar={() => navigation.goBack()}
            onSenhaRedefinida={() =>
              navigation.reset({ index: 0, routes: [{ name: 'Login' }] })
            }
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Payment">
        {({ navigation, route }) => (
          <PaymentScreen />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
