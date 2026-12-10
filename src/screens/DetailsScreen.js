import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { auth } from '../../firebaseConfig';
import { fetchPokemon, artUrl, cap, TYPE_PT, STAT_PT } from '../services/api';
import { getProfile, setFavorite } from '../services/userService';
import Loading from '../components/Loading';
import { colors, shadow } from '../theme';

export default function DetailsScreen({ route }) {
  const { pokemon } = route.params;
  const [info, setInfo] = useState(null);
  const [fav, setFav] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [d, profile] = await Promise.all([fetchPokemon(pokemon.id), getProfile(auth.currentUser.uid)]);
        setInfo(d);
        setFav(profile?.favorites?.includes(pokemon.id) ?? false);
      } catch (e) {
        Alert.alert('Erro', e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [pokemon]);

  const toggle = async () => {
    try {
      await setFavorite(auth.currentUser.uid, pokemon.id, !fav);
      setFav(!fav);
    } catch (e) { Alert.alert('Erro', e.message); }
  };

  if (loading) return <Loading text="Carregando detalhes..." />;
  if (!info) return <Loading text="Não foi possível carregar." />;

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={s.container}>
      <View style={s.card}>
        <Image source={{ uri: artUrl(pokemon.id) }} style={s.img} />
        <Text style={s.num}>#{String(pokemon.id).padStart(3, '0')}</Text>
        <Text style={s.title}>{cap(pokemon.name)}</Text>
        <View style={s.types}>
          {info.types.map((t) => (
            <View key={t} style={s.chip}><Text style={s.chipTxt}>{TYPE_PT[t] ?? cap(t)}</Text></View>
          ))}
        </View>

        <View style={s.row}><Text style={s.label}>Altura</Text><Text style={s.value}>{info.height} m</Text></View>
        <View style={s.row}><Text style={s.label}>Peso</Text><Text style={s.value}>{info.weight} kg</Text></View>
        <View style={s.row}><Text style={s.label}>Experiência base</Text><Text style={s.value}>{info.exp}</Text></View>
        <View style={s.row}><Text style={s.label}>Habilidades</Text><Text style={s.value}>{info.abilities.map(cap).join(', ')}</Text></View>

        <Text style={s.section}>Status</Text>
        {info.stats.map((st) => (
          <View key={st.name} style={s.statRow}>
            <Text style={s.statName}>{STAT_PT[st.name] ?? st.name}</Text>
            <Text style={s.statVal}>{st.value}</Text>
            <View style={s.bar}><View style={[s.fill, { width: `${Math.min(st.value / 180, 1) * 100}%` }]} /></View>
          </View>
        ))}
      </View>

      <TouchableOpacity style={[s.btn, fav && s.btnOn]} onPress={toggle} activeOpacity={0.85}>
        <Ionicons name={fav ? 'heart' : 'heart-outline'} size={20} color={fav ? '#fff' : colors.danger} />
        <Text style={[s.btnTxt, fav && { color: '#fff' }]}>{fav ? ' Remover dos favoritos' : ' Favoritar'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 20, ...shadow },
  img: { width: 180, height: 180, alignSelf: 'center' },
  num: { textAlign: 'center', color: colors.muted, fontWeight: '600' },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, textAlign: 'center', marginVertical: 4 },
  types: { flexDirection: 'row', justifyContent: 'center', marginBottom: 14 },
  chip: { backgroundColor: colors.primarySoft, paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20, marginHorizontal: 4 },
  chipTxt: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  row: { flexDirection: 'row', paddingVertical: 10, borderTopWidth: 1, borderTopColor: colors.border },
  label: { color: colors.muted, width: 130 },
  value: { flex: 1, color: colors.text, fontWeight: '600', textAlign: 'right' },
  section: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 14, marginBottom: 6 },
  statRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5 },
  statName: { width: 90, color: colors.muted, fontSize: 13 },
  statVal: { width: 34, fontWeight: '700', color: colors.text },
  bar: { flex: 1, height: 8, backgroundColor: colors.border, borderRadius: 4, overflow: 'hidden' },
  fill: { height: 8, backgroundColor: colors.primary, borderRadius: 4 },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.danger, padding: 15, borderRadius: 14, marginTop: 18 },
  btnOn: { backgroundColor: colors.danger },
  btnTxt: { color: colors.danger, fontWeight: '700', fontSize: 16 },
});
