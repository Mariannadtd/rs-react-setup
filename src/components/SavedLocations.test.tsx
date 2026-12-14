import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import type { SavedLocation } from '../types';
import { SavedLocations } from './SavedLocations';

const location: SavedLocation = {
  id: 'london-1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.12,
  units: 'metric',
  weather: {
    tempC: 15,
    code: 1,
    fetchedAt: 1000,
  },
  status: 'success',
};

describe('SavedLocations', () => {
  it('displays a location and handles refetch and removal', async () => {
    const user = userEvent.setup();
    const onRefetch = vi.fn();
    const onRemove = vi.fn();

    render(
      <SavedLocations
        locations={[location]}
        onRefetch={onRefetch}
        onRemove={onRemove}
        isRefetching={false}
      />,
    );

    expect(screen.getByText(/London/iu)).toHaveTextContent('15 °C');

    await user.click(screen.getByRole('button', { name: 'Refetch' }));
    expect(onRefetch).toHaveBeenCalledWith('london-1');

    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(onRemove).toHaveBeenCalledWith('london-1');
  });
});
