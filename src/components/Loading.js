import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function Loading({ text = 'Carregando...' }) {
  return (
    <View style={s.box}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={s.txt}>{text}</Text>
    </View>
  );
}
const s = StyleSheet.create({
  box: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.bg },
  txt: { marginTop: 12, color: colors.muted },
});
