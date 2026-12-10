const BASE = 'https://pokeapi.co/api/v2';
const IMG = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

export const spriteUrl = (id) => `${IMG}/${id}.png`;
export const artUrl = (id) => `${IMG}/other/official-artwork/${id}.png`;

export const cap = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : '');

export const TYPE_PT = {
  normal: 'Normal', fire: 'Fogo', water: 'Água', grass: 'Planta', electric: 'Elétrico',
  ice: 'Gelo', fighting: 'Lutador', poison: 'Veneno', ground: 'Terra', flying: 'Voador',
  psychic: 'Psíquico', bug: 'Inseto', rock: 'Pedra', ghost: 'Fantasma', dragon: 'Dragão',
  dark: 'Sombrio', steel: 'Aço', fairy: 'Fada',
};

export const STAT_PT = {
  hp: 'HP', attack: 'Ataque', defense: 'Defesa',
  'special-attack': 'Atq. Esp.', 'special-defense': 'Def. Esp.', speed: 'Velocidade',
};

// API pública PokéAPI (sem chave): lista dos 151 primeiros Pokémon
export async function fetchPokemons() {
  const res = await fetch(`${BASE}/pokemon?limit=151`);
  if (!res.ok) throw new Error(`Erro ao carregar Pokémon (${res.status})`);
  const data = await res.json();
  if (!Array.isArray(data.results)) throw new Error('Resposta inesperada da API');
  return data.results.map((p) => ({
    id: p.url.split('/').filter(Boolean).pop(),
    name: p.name,
  }));
}

// Detalhes de um Pokémon
export async function fetchPokemon(id) {
  const res = await fetch(`${BASE}/pokemon/${id}`);
  if (!res.ok) throw new Error(`Erro ao carregar detalhes (${res.status})`);
  const d = await res.json();
  return {
    height: d.height / 10,
    weight: d.weight / 10,
    exp: d.base_experience,
    types: d.types.map((t) => t.type.name),
    abilities: d.abilities.map((a) => a.ability.name),
    stats: d.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
  };
}
