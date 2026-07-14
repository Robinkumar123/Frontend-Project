import { useEffect, useState } from 'react';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  expired: boolean;
}

function diffToParts(target: number): CountdownParts {
  const now = Date.now();
  const totalSeconds = Math.max(0, Math.floor((target - now) / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, totalSeconds, expired: totalSeconds <= 0 };
}

/** Live countdown to a target ISO date, ticking every second. */
export function useCountdown(targetIso?: string): CountdownParts {
  const target = targetIso ? new Date(targetIso).getTime() : Date.now();
  const [parts, setParts] = useState<CountdownParts>(() => diffToParts(target));

  useEffect(() => {
    const id = setInterval(() => {
      setParts(diffToParts(target));
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  return parts;
}
