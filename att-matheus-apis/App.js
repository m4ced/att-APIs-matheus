import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './screens/home';
import Usuario from './screens/usuario';
import Repositorios from './screens/repositorios';
import Conta from './screens/conta';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Usuario" component={Usuario} />
        <Stack.Screen name="Repositorios" component={Repositorios} />
        <Stack.Screen name="Conta" component={Conta} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}