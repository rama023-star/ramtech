import { useEffect, useState } from 'react';

/** Avoid unintended native submissions before the form handlers are available. */
export function useClientReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}
