import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import { createProfile } from '../services/userService';
import Loading from '../components/Loading';
import { colors } from '../theme';

function Field({ icon, ...props }) {
  return (
    <View style={s.field}>
      <Ionicons name={icon} size={20} color={colors.muted} />
      <TextInput style={s.input} placeholderTextColor="#9ca3af" autoCorrect={false} {...props} />
    </View>
  );
}

export default function LoginScreen() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email || !password || (isRegister && !name)) return Alert.alert('Preencha todos os campos');
    setLoading(true);
    try {
      if (isRegister) {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await createProfile(cred.user.uid, { name, email: email.trim() });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (e) {
      Alert.alert('Erro', e.message);
      setLoading(false);
    }
  };

  if (loading) return <Loading text="Autenticando..." />;

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.primary }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={s.hero}>
          <View style={s.logo}><Ionicons name="radio-button-on-outline" size={40} color={colors.primary} /></View>
          <Text style={s.appName}>Pokédex</Text>
          <Text style={s.subtitle}>{isRegister ? 'Crie sua conta e monte sua coleção' : 'Entre para ver seus Pokémon'}</Text>
        </View>

        <View style={s.card}>
          <Text style={s.title}>{isRegister ? 'Criar conta' : 'Entrar'}</Text>
          {isRegister && <Field icon="person-outline" placeholder="Nome" value={name} onChangeText={setName} />}
          <Field icon="mail-outline" placeholder="E-mail" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <Field icon="lock-closed-outline" placeholder="Senha (mín. 6)" secureTextEntry value={password} onChangeText={setPassword} />

          <TouchableOpacity style={s.btn} onPress={submit} activeOpacity={0.85}>
            <Text style={s.btnTxt}>{isRegister ? 'Registrar' : 'Login'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsRegister(!isRegister)}>
            <Text style={s.link}>{isRegister ? 'Já tenho conta' : 'Não tenho conta — Registrar'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  hero: { alignItems: 'center', paddingTop: 80, paddingBottom: 36 },
  logo: { width: 80, height: 80, borderRadius: 24, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  appName: { color: '#fff', fontSize: 28, fontWeight: '800', marginTop: 14 },
  subtitle: { color: '#c7d2fe', marginTop: 4 },
  card: { flex: 1, backgroundColor: colors.bg, borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24, paddingTop: 28 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 18 },
  field: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14, marginBottom: 12 },
  input: { flex: 1, paddingVertical: 14, marginLeft: 10, fontSize: 16, color: '#111827' },
  btn: { backgroundColor: colors.primary, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 8 },
  btnTxt: { color: '#fff', fontWeight: '700', fontSize: 16 },
  link: { color: colors.primary, textAlign: 'center', marginTop: 18, fontWeight: '600' },
});
