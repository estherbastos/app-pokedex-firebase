import React from 'react';
import { TouchableOpacity, Text, View, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, shadow } from '../theme';
import { spriteUrl, cap } from '../services/api';

export default function PokemonItem({ pokemon, favorite, onPress }) {
  return (
    <TouchableOpacity style={s.card} onPress={onPress} activeOpacity={0.8}>
      <View style={s.imgBox}>
        <Image source={{ uri: spriteUrl(pokemon.id) }} style={s.img} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.title}>{cap(pokemon.name)}</Text>
        <Text style={s.body}>#{String(pokemon.id).padStart(3, '0')}</Text>
      </View>
      <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={22} color={colors.danger} />
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, padding: 10, marginHorizontal: 16, marginVertical: 5, borderRadius: 16, ...shadow },
  imgBox: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  img: { width: 52, height: 52 },
  title: { fontWeight: '700', fontSize: 16, color: colors.text },
  body: { color: colors.muted, marginTop: 2, fontSize: 13 },
});
