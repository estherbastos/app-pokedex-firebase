import { useState, useEffect, useCallback } from 'react';
import { fetchPokemons } from '../services/api';
import { getProfile } from '../services/userService';
import { auth } from '../../firebaseConfig';

// Custom hook: carrega Pokémon (API) + favoritos (Firestore) com controle de loading
export default function usePokemons() {
  const [pokemons, setPokemons] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [data, profile] = await Promise.all([
        fetchPokemons(),
        getProfile(auth.currentUser.uid),
      ]);
      setPokemons(data);
      setFavorites((profile?.favorites ?? []).filter((f) => typeof f === 'string'));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { pokemons, favorites, loading, error, reload: load };
}
