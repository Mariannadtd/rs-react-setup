import { useState } from 'react';

export function ErrorTestButton() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error triggered by the user.');
  }

  return (
    <button type="button" onClick={() => setShouldThrow(true)}>
      Trigger test error
    </button>
  );
}
