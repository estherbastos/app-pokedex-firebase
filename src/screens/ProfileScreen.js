import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { auth } from '../../firebaseConfig';
import { getProfile, updateProfile } from '../services/userService';
import Loading from '../components/Loading';
import { colors, shadow } from '../theme';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [favCount, setFavCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile(auth.currentUser.uid)
      .then((p) => { setName(p?.name ?? ''); setFavCount((p?.favorites ?? []).filter((f) => typeof f === 'string').length); })
      .catch((e) => Alert.alert('Erro', e.message))
      .finally(() => setLoading(false));
  }, []);

  const save = async () => {
    try {
      await updateProfile(auth.currentUser.uid, { name });
      Alert.alert('Perfil atualizado!');
    } catch (e) { Alert.alert('Erro', e.message); }
  };

  if (loading) return <Loading />;

  return (
    <View style={s.container}>
      <View style={s.header}>
        <View style={s.avatar}><Text style={s.avatarTxt}>{(name || '?')[0].toUpperCase()}</Text></View>
        <Text style={s.name}>{name || 'Sem nome'}</Text>
        <Text style={s.email}>{auth.currentUser.email}</Text>
      </View>

      <View style={s.stat}>
        <Ionicons name="heart" size={22} color={colors.danger} />
        <Text style={s.statTxt}>{favCount} favoritos salvos no Firestore</Text>
      </View>

      <Text style={s.label}>Nome</Text>
      <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Seu nome" placeholderTextColor="#9ca3af" />

      <TouchableOpacity style={s.btn} onPress={save} activeOpacity={0.85}>
        <Text style={s.btnTxt}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.bg },
  header: { alignItems: 'center', marginVertical: 20 },
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { color: '#fff', fontSize: 34, fontWeight: '800' },
  name: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 12 },
  email: { color: colors.muted, marginTop: 2 },
  stat: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 20, ...shadow },
  statTxt: { marginLeft: 10, color: colors.text, fontWeight: '600' },
  label: { color: colors.muted, marginBottom: 6, fontWeight: '600' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 14, fontSize: 16, color: '#111827' },
  btn: { backgroundColor: colors.primary, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 20 },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
