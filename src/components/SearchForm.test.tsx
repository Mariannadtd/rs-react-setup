import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import { SearchForm } from './SearchForm';

describe('SearchForm', () => {
  it('submits the trimmed city and selected units', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<SearchForm onSearch={onSearch} />);

    await user.type(screen.getByRole('searchbox', { name: 'City' }), '  London  ');

    await user.selectOptions(screen.getByRole('combobox', { name: 'Units' }), 'imperial');

    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith({
      city: 'London',
      units: 'imperial',
    });
  });
});
