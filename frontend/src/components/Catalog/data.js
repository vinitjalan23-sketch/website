import mobiles from '../../data/mobiles.json';
import photos from '../../data/photos.json';

// Dukaan ka WhatsApp number country code ke saath (jaise 91XXXXXXXXXX). Khali ho to order button nahi dikhta.
export const SHOP_WHATSAPP = '';

const clean = (s) => s.toLowerCase().replace(/[^a-z0-9+]/g, '');
export const idOf = (m) => `${clean(`${m.b}${m.n}`)}-${m.k}${m.r}`;
export const photoOf = (m) => photos[clean(`${m.b} ${m.n}`)];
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
export default list;
