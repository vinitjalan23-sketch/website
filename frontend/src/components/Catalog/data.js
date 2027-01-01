import mobiles from '../../data/mobiles.json';
import photos from '../../data/photos.json';

// Dukaan ka WhatsApp number country code ke saath (jaise 91XXXXXXXXXX). Khali ho to order button nahi dikhta.
export const SHOP_WHATSAPP = '';

const clean = (s) => s.toLowerCase().replace(/[^a-z0-9+]/g, '');
export const idOf = (m) => `${clean(`${m.b}${m.n}`)}-${m.k}${m.r}`;
export const photosOf = (m, colour = '') => {
  const p = photos[clean(`${m.b} ${m.n}`)];
  if (!p) return [];
  return p[clean(colour)] || p[''] || Object.values(p)[0];
};
export const photoUrl = (f) => `/phones/${encodeURIComponent(f)}`;

// "GALAXY A06 4+64GB" -> model "GALAXY A06", storage "4+64GB"
const storage = /\s*\b(\d+\s*\+\s*\d+\s*(GB|TB)?)\b/i;
export const storageOf = (m) => (m.n.match(storage) || [])[1];
const baseOf = (m) => `${m.b} ${m.n.replace(storage, '')} ${m.k}${m.r}`.toLowerCase();
export const typeOf = (m) => (m.r === 1 ? 'Refurbished' : m.k === 1 ? 'Keypad Phone' : 'Smartphone');
export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
export const lowest = (m) => Math.min(...m.v.map((v) => v[1]));
// Ek hi model do baar likha ho (spacing/capital ka farq) to colours jod do
const byKey = new Map();
mobiles.forEach((m) => {
  const old = byKey.get(idOf(m));
  byKey.set(idOf(m), old ? { ...old, v: [...old.v, ...m.v.filter(([c, p]) => !old.v.some(([oc, op]) => oc === c && op === p))] } : m);
});
const list = [...byKey.values()];
export const byId = (id) => byKey.get(id);
export const variantsOf = (m) => (storageOf(m) ? list.filter((x) => storageOf(x) && baseOf(x) === baseOf(m)) : []);
export default list;
