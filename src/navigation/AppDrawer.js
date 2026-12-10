import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import HomeStack from './HomeStack';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../theme';

const Drawer = createDrawerNavigator();

function CustomDrawer(props) {
  const email = auth.currentUser?.email ?? '';
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
      <View style={s.header}>
        <View style={s.avatar}><Text style={s.avatarTxt}>{email[0]?.toUpperCase()}</Text></View>
        <Text style={s.email} numberOfLines={1}>{email}</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem
        label="Sair"
        inactiveTintColor={colors.danger}
        icon={({ size }) => <Ionicons name="log-out-outline" color={colors.danger} size={size} />}
        onPress={() => signOut(auth)}
      />
    </DrawerContentScrollView>
  );
}

const icon = (name) => ({ color, size }) => <Ionicons name={name} color={color} size={size} />;

export default function AppDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={(p) => <CustomDrawer {...p} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
        drawerActiveTintColor: colors.primary,
        drawerActiveBackgroundColor: colors.primarySoft,
        drawerInactiveTintColor: colors.text,
      }}
    >
      <Drawer.Screen name="Início" component={HomeStack} options={{ drawerIcon: icon('home-outline') }} />
      <Drawer.Screen name="Perfil" component={ProfileScreen} options={{ drawerIcon: icon('person-outline') }} />
    </Drawer.Navigator>
  );
}

const s = StyleSheet.create({
  header: { backgroundColor: colors.primary, padding: 20, paddingTop: 60, marginBottom: 8 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: colors.primary, fontSize: 24, fontWeight: '800' },
  email: { color: '#fff', marginTop: 10, fontWeight: '600' },
});
