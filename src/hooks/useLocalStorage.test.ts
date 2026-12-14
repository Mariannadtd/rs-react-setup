import { act, renderHook, waitFor } from '@testing-library/react';

import { useLocalStorage } from './useLocalStorage';

type CounterAction = {
  type: 'INCREMENT';
};

function counterReducer(state: number, action: CounterAction) {
  if (action.type === 'INCREMENT') {
    return state + 1;
  }

  return state;
}

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('reads the stored state and saves its changes', async () => {
    localStorage.setItem('counter', '2');

    const { result } = renderHook(() => useLocalStorage('counter', counterReducer, 0));

    expect(result.current[0]).toBe(2);

    act(() => {
      result.current[1]({ type: 'INCREMENT' });
    });

    expect(result.current[0]).toBe(3);

    await waitFor(() => {
      expect(localStorage.getItem('counter')).toBe('3');
    });
  });
});
