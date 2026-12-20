import { useEffect, useState } from 'react';
import { getCharacter } from '../api/characters';
import type { Character } from '../types/character';

export function useCharacter(id: string) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    async function loadCharacter() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getCharacter(id);

        if (isCurrent) {
          setCharacter(data);
        }
      } catch {
        if (isCurrent) {
          setCharacter(null);
          setError('Unable to load character details.');
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    void loadCharacter();

    return () => {
      isCurrent = false;
    };
  }, [id]);

  return { character, isLoading, error };
}
