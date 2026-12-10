import React, { useState, useCallback } from 'react';
import { View, FlatList, TextInput, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import usePokemons from '../hooks/usePokemons';
import PokemonItem from '../components/PokemonItem';
import Loading from '../components/Loading';
import { colors, shadow } from '../theme';

const FILTERS = [
  { key: 'all', label: 'Todos' },
  { key: 'fav', label: '❤ Favoritos' },
];

export default function DashboardScreen({ navigation }) {
  const { pokemons, favorites, loading, error, reload } = usePokemons();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  // Recarrega favoritos ao voltar da tela de detalhes
  useFocusEffect(useCallback(() => { reload(); }, [reload]));

  if (loading) return <Loading text="Carregando Pokémon..." />;
  if (error) return (
    <View style={s.center}>
      <Ionicons name="cloud-offline-outline" size={48} color={colors.muted} />
      <Text style={s.msg}>{error}</Text>
      <TouchableOpacity onPress={reload}><Text style={s.retry}>Tentar novamente</Text></TouchableOpacity>
    </View>
  );

  const filtered = pokemons.filter((p) => {
    const okText = p.name.toLowerCase().includes(search.toLowerCase());
    const okFilter = filter === 'all' || favorites.includes(p.id);
    return okText && okFilter;
  });

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={s.search}>
        <Ionicons name="search-outline" size={20} color={colors.muted} />
        <TextInput style={s.searchInput} placeholder="Buscar Pokémon..." placeholderTextColor="#9ca3af"
          value={search} onChangeText={setSearch} autoCapitalize="none" />
      </View>
      <View style={s.chips}>
        {FILTERS.map((f) => (
          <TouchableOpacity key={f.key} style={[s.chip, filter === f.key && s.chipOn]} onPress={() => setFilter(f.key)}>
            <Text style={[s.chipTxt, filter === f.key && { color: '#fff' }]}>{f.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={s.count}>{filtered.length} Pokémon · {favorites.length} favoritos</Text>
      <FlatList
        data={filtered}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => (
          <PokemonItem pokemon={item} favorite={favorites.includes(item.id)}
            onPress={() => navigation.navigate('Detalhes', { pokemon: item })} />
        )}
        ListEmptyComponent={<Text style={s.msg}>Nenhum Pokémon encontrado.</Text>}
      />
    </View>
  );
}

const s = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', margin: 16, marginBottom: 10, paddingHorizontal: 14, borderRadius: 14, ...shadow },
  searchInput: { flex: 1, paddingVertical: 12, marginLeft: 10, fontSize: 15, color: '#111827' },
  chips: { flexDirection: 'row', paddingHorizontal: 16 },
  chip: { paddingHorizontal: 16, justifyContent: 'center', height: 34, borderRadius: 17, backgroundColor: '#fff', marginRight: 8, borderWidth: 1, borderColor: colors.border },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipTxt: { color: colors.text, fontWeight: '600', fontSize: 13 },
  count: { marginHorizontal: 20, marginVertical: 8, color: colors.muted, fontSize: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  msg: { color: colors.muted, textAlign: 'center', marginTop: 12 },
  retry: { color: colors.primary, marginTop: 12, fontWeight: '700' },
});
