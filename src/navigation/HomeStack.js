import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/DashboardScreen';
import DetailsScreen from '../screens/DetailsScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen
        name="Detalhes"
        component={DetailsScreen}
        options={{ headerShown: true, title: 'Detalhes', headerTintColor: colors.primary, headerTitleStyle: { fontWeight: '700' } }}
      />
    </Stack.Navigator>
  );
}
