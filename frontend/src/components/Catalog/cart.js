import { useEffect, useState } from 'react';

const KEY = 'vm-cart';
const EVENT = 'vm-cart-change';

// Only model id, colour and quantity are stored; the price is always read from the catalog.
export const readCart = () => {
  try { const c = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(c) ? c : []; } catch (e) { return []; }
};
const write = (items) => {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { return; }
  window.dispatchEvent(new Event(EVENT));
};
const same = (x, id, color) => x.id === id && x.color === color;

export const addToCart = (id, color) => {
  const c = readCart();
  write(c.some((x) => same(x, id, color))
    ? c.map((x) => (same(x, id, color) ? { ...x, qty: Math.min(x.qty + 1, 10) } : x))
    : [...c, { id, color, qty: 1 }]);
};
export const setQty = (id, color, qty) => write(readCart().map((x) => (same(x, id, color) ? { ...x, qty: Math.max(1, Math.min(qty, 10)) } : x)));
export const removeFromCart = (id, color) => write(readCart().filter((x) => !same(x, id, color)));

export const useCart = () => {
  const [items, setItems] = useState(readCart);
  useEffect(() => {
    const sync = () => setItems(readCart());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener('storage', sync); };
  }, []);
  return items;
};
