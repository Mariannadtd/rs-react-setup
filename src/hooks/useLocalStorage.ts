import { useEffect, useReducer } from 'react';

type Reducer<State, Action> = (state: State, action: Action) => State;

function readStoredState<State>(key: string, initialState: State): State {
  const storedState = localStorage.getItem(key);

  if (!storedState) {
    return initialState;
  }

  try {
    return JSON.parse(storedState) as State;
  } catch {
    return initialState;
  }
}

export function useLocalStorage<State, Action>(
  key: string,
  reducer: Reducer<State, Action>,
  initialState: State,
) {
  const [state, dispatch] = useReducer(reducer, initialState, (fallbackState) =>
    readStoredState(key, fallbackState),
  );

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, dispatch] as const;
}
