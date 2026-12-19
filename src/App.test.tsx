import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { App } from './App';

describe('App', () => {
  it('renders the character catalog route', () => {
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
  });
});
