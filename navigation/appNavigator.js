import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../navigation/screens/HomeScreen';
import SobreScreen from './screens/SobreScreen';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Sobre') {
            iconName = focused ? 'busines' : 'busines-outline';
          } 

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FFFF', // Preto
        tabBarInactiveTintColor: '#FFFF', // Preto
        tabBarStyle: {
          backgroundColor: '#3c008bff', // Cor de fundo
        },
        headerShown: false, // Configuração do cabeçalho
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Sobre" component={SobreScreen} />

    </Tab.Navigator>
  );
};

export default AppNavigator;
