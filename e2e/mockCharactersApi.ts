import type { Page } from '@playwright/test';
import type { Character } from '../src/types/character';

const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'rick.jpg',
};

const morty: Character = {
  ...rick,
  id: 2,
  name: 'Morty Smith',
  image: 'morty.jpg',
};

export async function mockCharactersApi(page: Page) {
  await page.route('https://rickandmortyapi.com/api/character**', async (route) => {
    const url = new URL(route.request().url());

    if (/\/\d+$/u.test(url.pathname)) {
      await route.fulfill({ json: rick });
      return;
    }

    const character = url.searchParams.has('name') ? morty : rick;

    await route.fulfill({
      json: {
        info: {
          count: 2,
          pages: 2,
          next: 'page=2',
          prev: null,
        },
        results: [character],
      },
    });
  });
}
