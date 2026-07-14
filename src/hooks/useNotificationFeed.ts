import { useEffect, useState } from 'react';
import { products } from '../data/products';
import type { Notification } from '../types';

const FIRST_NAMES = ['Arjun', 'Maya', 'Leo', 'Priya', 'Noah', 'Zara', 'Kai', 'Ines', 'Theo', 'Sana', 'Marcus', 'Yuki'];
const CITIES = ['Chennai', 'Berlin', 'Lagos', 'Austin', 'Manila', 'Toronto', 'Lisbon', 'Seoul', 'Nairobi', 'Osaka'];

let counter = 0;

function randomOf<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildNotification(): Notification {
  counter += 1;
  const name = randomOf(FIRST_NAMES);
  const city = randomOf(CITIES);
  const product = randomOf(products);
  const size = randomOf(product.sizes);
  return {
    id: `notif-${Date.now()}-${counter}`,
    text: `${name} from ${city} just copped the ${product.name} in ${size}`,
    timeAgo: 'just now',
  };
}

/** Drives a rolling feed of fake "recently sold" toast notifications. */
export function useNotificationFeed(enabled = true, intervalMs = 7000) {
  const [feed, setFeed] = useState<Notification[]>([]);

  useEffect(() => {
    if (!enabled) return;
    const first = setTimeout(() => setFeed((f) => [...f.slice(-2), buildNotification()]), 2500);
    const id = setInterval(() => {
      setFeed((f) => [...f.slice(-2), buildNotification()]);
    }, intervalMs);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [enabled, intervalMs]);

  const dismiss = (id: string) => setFeed((f) => f.filter((n) => n.id !== id));

  return { feed, dismiss };
}
