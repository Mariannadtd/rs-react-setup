import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';

import { loadWeather } from '../api/weather';
import type { WeatherResult } from '../types';
import { useWeather } from './useWeather';

vi.mock('../api/weather', () => ({
  loadWeather: vi.fn(),
}));

const weather: WeatherResult = {
  name: 'London',
  latitude: 51.5,
  longitude: -0.12,
  units: 'metric',
  temperature: 15,
  code: 1,
  fetchedAt: 1000,
};

beforeEach(() => {
  vi.clearAllMocks();
});

it('changes from idle through loading to success', async () => {
  vi.mocked(loadWeather).mockResolvedValue(weather);

  const { result } = renderHook(() => useWeather());

  expect(result.current.weatherState).toEqual({
    status: 'idle',
  });

  act(() => {
    result.current.search({
      city: 'London',
      units: 'metric',
    });
  });

  expect(result.current.weatherState).toEqual({
    status: 'loading',
  });

  await waitFor(() => {
    expect(result.current.weatherState).toEqual({
      status: 'success',
      data: weather,
    });
  });

  expect(loadWeather).toHaveBeenCalledWith({
    city: 'London',
    units: 'metric',
  });
});

it('stores a human-readable request error', async () => {
  vi.mocked(loadWeather).mockRejectedValue(new Error('Weather service is unavailable.'));

  const { result } = renderHook(() => useWeather());

  act(() => {
    result.current.search({
      city: 'London',
      units: 'metric',
    });
  });

  await waitFor(() => {
    expect(result.current.weatherState).toEqual({
      status: 'error',
      message: 'Weather service is unavailable.',
    });
  });
});
