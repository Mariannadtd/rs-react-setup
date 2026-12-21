import type { Character, CharactersResponse } from '../types/character';

const CHARACTERS_URL = 'https://rickandmortyapi.com/api/character';

interface GetCharactersOptions {
  page: number;
  search: string;
}

export async function getCharacters({
  page,
  search,
}: GetCharactersOptions): Promise<CharactersResponse> {
  const params = new URLSearchParams({
    page: String(page),
  });

  const trimmedSearch = search.trim();

  if (trimmedSearch) {
    params.set('name', trimmedSearch);
  }

  const response = await fetch(`${CHARACTERS_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Failed to load characters: ${response.status}`);
  }

  return (await response.json()) as CharactersResponse;
}

export async function getCharacter(id: string): Promise<Character> {
  const response = await fetch(`${CHARACTERS_URL}/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to load character: ${response.status}`);
  }

  return (await response.json()) as Character;
}
