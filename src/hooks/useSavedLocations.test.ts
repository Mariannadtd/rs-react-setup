import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';

import { findCurrentWeather } from '../api/weather';
import type { WeatherResult } from '../types';
import { useSavedLocations } from './useSavedLocations';

vi.mock('../api/weather', () => ({
  findCurrentWeather: vi.fn(),
}));

const weather: WeatherResult = {
  name: 'London',
  latitude: 51.5,
  longitude: -0.12,
  units: 'imperial',
  temperature: 59,
  code: 1,
  fetchedAt: 1000,
};

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

it('saves and removes a location', () => {
  const { result } = renderHook(() => useSavedLocations());

  act(() => {
    result.current.save(weather);
  });

  expect(result.current.locations).toHaveLength(1);
  expect(result.current.locations[0]).toMatchObject({
    name: 'London',
    units: 'imperial',
    status: 'success',
    weather: {
      tempC: 15,
      code: 1,
      fetchedAt: 1000,
    },
  });

  const id = result.current.locations[0]?.id;

  expect(id).toBeDefined();

  if (!id) {
    return;
  }

  act(() => {
    result.current.remove(id);
  });

  expect(result.current.locations).toEqual([]);
});

it('refetches one saved location', async () => {
  vi.mocked(findCurrentWeather).mockResolvedValue({
    ...weather,
    temperature: 68,
    fetchedAt: 2000,
  });

  const { result } = renderHook(() => useSavedLocations());

  act(() => {
    result.current.save(weather);
  });

  const id = result.current.locations[0]?.id;

  expect(id).toBeDefined();

  if (!id) {
    return;
  }

  act(() => {
    result.current.refetch(id);
  });

  expect(result.current.isRefetching).toBe(true);
  expect(result.current.locations[0]?.status).toBe('loading');

  await waitFor(() => {
    expect(result.current.isRefetching).toBe(false);
  });

  expect(result.current.locations[0]).toMatchObject({
    status: 'success',
    weather: {
      tempC: 20,
      code: 1,
      fetchedAt: 2000,
    },
  });

  expect(findCurrentWeather).toHaveBeenCalledOnce();
});
