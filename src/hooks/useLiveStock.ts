import { useEffect, useRef, useState } from 'react';

/**
 * Simulates a live-selling inventory: stock occasionally ticks down on its
 * own (as if other shoppers are buying), never going below zero, and never
 * increasing. Returns the current stock map plus a running "sold" counter.
 */
export function useLiveStock(initialStock: Record<string, number>, active = true) {
  const [stock, setStock] = useState<Record<string, number>>(initialStock);
  const [soldJustNow, setSoldJustNow] = useState(0);
  const stockRef = useRef(stock);
  stockRef.current = stock;

  // reset when the underlying product changes
  useEffect(() => {
    setStock(initialStock);
    setSoldJustNow(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(initialStock)]);

  useEffect(() => {
    if (!active) return;
    const tick = () => {
      const current = stockRef.current;
      const sizesWithStock = Object.keys(current).filter((s) => current[s] > 0);
      if (sizesWithStock.length === 0) return;
      // ~55% chance a "sale" happens on any given tick
      if (Math.random() < 0.55) {
        const size = sizesWithStock[Math.floor(Math.random() * sizesWithStock.length)];
        setStock((prev) => ({ ...prev, [size]: Math.max(0, prev[size] - 1) }));
        setSoldJustNow((n) => n + 1);
      }
    };
    const interval = setInterval(tick, 4000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, [active]);

  const totalRemaining = Object.values(stock).reduce((a, b) => a + b, 0);
  const totalInitial = Object.values(initialStock).reduce((a, b) => a + b, 0);

  return { stock, soldJustNow, totalRemaining, totalInitial };
}
