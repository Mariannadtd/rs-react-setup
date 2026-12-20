import { useEffect, useState } from 'react';
import { getCharacters } from '../api/characters';
import type { Character, PageInfo } from '../types/character';

export function useCharacters(page: number, search: string) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [info, setInfo] = useState<PageInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    async function loadCharacters() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getCharacters({ page, search });

        if (isCurrent) {
          setCharacters(data.results);
          setInfo(data.info);
        }
      } catch {
        if (isCurrent) {
          setCharacters([]);
          setInfo(null);
          setError('Unable to load characters.');
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    void loadCharacters();

    return () => {
      isCurrent = false;
    };
  }, [page, search]);

  return { characters, info, isLoading, error };
}
