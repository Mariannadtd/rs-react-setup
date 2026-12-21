import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { App } from './App';
import type { CharactersResponse } from './types/character';

const charactersResponse: CharactersResponse = {
  info: {
    count: 2,
    pages: 2,
    next: 'page=2',
    prev: null,
  },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: {
        name: 'Earth',
        url: '',
      },
      location: {
        name: 'Citadel of Ricks',
        url: '',
      },
      image: 'rick.jpg',
    },
  ],
};

function LocationDisplay() {
  const location = useLocation();

  return (
    <p data-testid="location">
      {location.pathname}
      {location.search}
    </p>
  );
}

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation((input: string | URL | Request) =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve(
            String(input).endsWith('/1') ? charactersResponse.results[0] : charactersResponse,
          ),
      }),
    ),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it('renders the character catalog route', async () => {
  render(
    <MemoryRouter initialEntries={['/characters?page=1']}>
      <App />
    </MemoryRouter>,
  );

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: /explore the multiverse/iu,
    }),
  ).toBeInTheDocument();

  expect(
    await screen.findByRole('heading', {
      level: 2,
      name: 'Rick Sanchez',
    }),
  ).toBeInTheDocument();
});
it('changes the page and updates the URL', async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter initialEntries={['/characters?page=1']}>
      <App />
      <LocationDisplay />
    </MemoryRouter>,
  );

  expect(await screen.findByText('Page 1 of 2')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Next' }));

  expect(await screen.findByText('Page 2 of 2')).toBeInTheDocument();
  expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=2');
});
it('opens and closes character details', async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter initialEntries={['/characters?page=1']}>
      <App />
      <LocationDisplay />
    </MemoryRouter>,
  );

  await screen.findByRole('heading', {
    name: 'Rick Sanchez',
  });

  await user.click(
    screen.getByRole('link', {
      name: 'View details',
    }),
  );

  expect(
    await screen.findByRole('complementary', {
      name: 'Character details',
    }),
  ).toBeInTheDocument();

  expect(screen.getByTestId('location')).toHaveTextContent('/characters/1?page=1');

  await user.click(
    screen.getByRole('button', {
      name: 'Close character details',
    }),
  );

  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=1');
});
it('updates the search URL and resets the page to 1', async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter initialEntries={['/characters?page=2']}>
      <App />
      <LocationDisplay />
    </MemoryRouter>,
  );

  await screen.findByText('Page 2 of 2');

  const searchInput = screen.getByRole('searchbox', {
    name: 'Search characters',
  });

  await user.type(searchInput, 'Morty');
  await user.click(screen.getByRole('button', { name: 'Search' }));

  expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=1&search=Morty');

  expect(fetch).toHaveBeenCalledWith(expect.stringContaining('page=1&name=Morty'));
});
