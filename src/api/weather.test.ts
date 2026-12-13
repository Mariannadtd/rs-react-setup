import { afterEach, expect, it, vi } from 'vitest';

import { findCurrentWeather, loadWeather } from './weather';

const geocodingData = {
  results: [
    {
      name: 'London',
      latitude: 51.5,
      longitude: -0.12,
    },
  ],
};

const currentWeatherData = {
  current: {
    time: '2026-12-13T12:00',
    temperature_2m: 59,
    weather_code: 1,
  },
};

afterEach(() => {
  vi.unstubAllGlobals();
});

it('finds a city and loads its current weather', async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce({
      ok: true,
      json: () => geocodingData,
    })
    .mockResolvedValueOnce({
      ok: true,
      json: () => currentWeatherData,
    });

  vi.stubGlobal('fetch', fetchMock);

  const result = await loadWeather({
    city: 'London',
    units: 'imperial',
  });

  expect(result).toMatchObject({
    name: 'London',
    latitude: 51.5,
    longitude: -0.12,
    units: 'imperial',
    temperature: 59,
    code: 1,
  });

  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(fetchMock).toHaveBeenNthCalledWith(
    1,
    expect.stringContaining('geocoding-api.open-meteo.com'),
  );
  expect(fetchMock).toHaveBeenNthCalledWith(
    2,
    expect.stringContaining('temperature_unit=fahrenheit'),
  );
});

it('reports a geocoding request failure', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: false,
    }),
  );

  await expect(loadWeather({ city: 'London', units: 'metric' })).rejects.toThrow(
    'Could not search for the city.',
  );
});

it('reports when the city is not found', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => ({ results: [] }),
    }),
  );

  await expect(loadWeather({ city: 'Unknown', units: 'metric' })).rejects.toThrow(
    'City not found.',
  );
});

it('reports a weather request failure', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: false,
    }),
  );

  await expect(
    findCurrentWeather(
      {
        name: 'London',
        latitude: 51.5,
        longitude: -0.12,
      },
      'metric',
    ),
  ).rejects.toThrow('Could not load the current weather.');
});

it('reports when current weather is missing', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => ({}),
    }),
  );

  await expect(
    findCurrentWeather(
      {
        name: 'London',
        latitude: 51.5,
        longitude: -0.12,
      },
      'metric',
    ),
  ).rejects.toThrow('Current weather is unavailable.');
});
