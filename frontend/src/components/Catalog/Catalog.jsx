import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import mobiles from '../../data/mobiles.json';
import photos from '../../data/photos.json';
import PhoneArt from './PhoneArt';

const photoOf = (m) => photos[`${m.b} ${m.n}`.toLowerCase().replace(/[^a-z0-9+]/g, '')];

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
const types = ['All', 'Smartphones', 'Keypad Phones', 'Refurbished'];
const brands = [...new Set(mobiles.map((m) => m.b))].sort((a, b) => a.localeCompare(b));
const lowest = (m) => Math.min(...m.v.map((v) => v[1]));

const Card = ({ m }) => {
  const [i, setI] = useState(0);
  const [color, price] = m.v[i] || m.v[0];
  return (
    <div className="bg-white border rounded-lg p-3 flex flex-col hover:shadow-lg transition">
      <div className="bg-gray-50 rounded flex justify-center py-3 relative">
        {photoOf(m)
          ? <img src={`/phones/${encodeURIComponent(photoOf(m))}`} alt={`${m.b} ${m.n}`} loading="lazy" className="h-36 object-contain" />
          : <PhoneArt color={color} keypad={m.k === 1} className="h-36" />}
        {m.r === 1 && <span className="absolute top-2 left-2 text-xs bg-yellow-200 px-2 rounded">Refurbished</span>}
      </div>
      <span className="text-xs text-gray-500 mt-2">{m.b}</span>
      <h3 className="text-sm font-medium leading-snug">{m.n}</h3>
      <div className="flex flex-wrap gap-1 mt-2">
        {m.v.map(([c, p], x) => (
          <button key={`${c}-${p}`} onClick={() => setI(x)} className={`text-xs border rounded px-1.5 py-0.5 ${x === i ? 'border-primary-blue text-primary-blue' : 'text-gray-600'}`}>{c}</button>
        ))}
      </div>
      <span className="text-lg font-bold mt-auto pt-2">{rupees(price)}</span>
    </div>
  );
};

const Catalog = () => {
  const { keyword } = useParams();
  const [params] = useSearchParams();
  const [type, setType] = useState('All');
  const [brand, setBrand] = useState('All');
  const [sort, setSort] = useState('popular');
  const [limit, setLimit] = useState(24);

  const category = params.get('category');
  useEffect(() => { setType(types.includes(category) ? category : 'All'); }, [category]);
  useEffect(() => { setLimit(24); }, [type, brand, sort, keyword]);

  const list = useMemo(() => {
    const words = (keyword || '').toLowerCase().split(/\s+/).filter(Boolean);
    const out = mobiles.filter((m) =>
      (type === 'All' || (type === 'Refurbished' ? m.r === 1 : type === 'Keypad Phones' ? m.k === 1 : m.k === 0 && m.r === 0)) &&
      (brand === 'All' || m.b === brand) &&
      words.every((w) => `${m.b} ${m.n} ${m.v.map((v) => v[0]).join(' ')}`.toLowerCase().includes(w)));
    if (sort === 'low') out.sort((a, b) => lowest(a) - lowest(b));
    if (sort === 'high') out.sort((a, b) => lowest(b) - lowest(a));
    return out;
  }, [keyword, type, brand, sort]);

  return (
    <section className="w-full max-w-7xl mx-auto px-2 py-4">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <h2 className="text-xl font-medium mr-auto">Hamare Mobiles <span className="text-sm text-gray-500">({list.length} models)</span></h2>
        <select aria-label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="border rounded px-2 py-1 text-sm bg-white">
          <option value="All">Sabhi brands</option>
          {brands.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded px-2 py-1 text-sm bg-white">
          <option value="popular">Popular</option>
          <option value="low">Price: kam se zyada</option>
          <option value="high">Price: zyada se kam</option>
        </select>
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {types.map((t) => (
          <button key={t} onClick={() => setType(t)} className={`text-sm border rounded-full px-3 py-1 ${t === type ? 'bg-primary-blue text-white' : 'bg-white'}`}>{t}</button>
        ))}
      </div>
      {list.length === 0 && <p className="py-10 text-center text-gray-500">Koi mobile nahi mila.</p>}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
        {list.slice(0, limit).map((m) => <Card key={`${m.b}-${m.n}-${m.k}-${m.r}`} m={m} />)}
      </div>
      {limit < list.length && (
        <button onClick={() => setLimit(limit + 24)} className="block mx-auto mt-4 bg-primary-blue text-white px-6 py-2 rounded-sm">Aur dekhen</button>
      )}
      <p className="text-xs text-gray-500 mt-4 text-center">Kuch tasveerein sirf illustration hain. Price aur stock badal sakte hain, kharidne se pehle dukaan par confirm karein.</p>
    </section>
  );
};

export default Catalog;
