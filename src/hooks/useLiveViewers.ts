import { useEffect, useState } from 'react';

/** Simulates a live "N people viewing this" counter with a gentle random walk. */
export function useLiveViewers(min = 18, max = 220, seedKey = '') {
  const seedBase = seedKey
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const start = min + ((seedBase * 7) % (max - min));
  const [count, setCount] = useState(start);

  useEffect(() => {
    setCount(min + ((seedBase * 7) % (max - min)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedKey]);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((prev) => {
        const delta = Math.floor(Math.random() * 9) - 4; // -4..+4
        const next = prev + delta;
        return Math.min(max, Math.max(min, next));
      });
    }, 2600);
    return () => clearInterval(id);
  }, [min, max]);

  return count;
}
