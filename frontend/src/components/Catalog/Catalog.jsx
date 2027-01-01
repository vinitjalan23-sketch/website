import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import mobiles, { idOf, typeOf, rupees, lowest } from './data';
import Photo from './Photo';

const types = ['All', 'Smartphones', 'Keypad Phones', 'Refurbished'];
const brands = [...new Set(mobiles.map((m) => m.b))].sort((a, b) => a.localeCompare(b));

const ranges = { All: [0, Infinity], '₹5,000 tak': [0, 5000], '₹5,001 - 10,000': [5001, 10000], '₹10,001 - 20,000': [10001, 20000], '₹20,001 - 40,000': [20001, 40000], '₹40,000 se upar': [40001, Infinity] };

const Card = ({ m, picked, onPick }) => {
  const [i, setI] = useState(0);
  const [color, price] = m.v[i] || m.v[0];
  return (
    <div className="bg-white border rounded-lg p-3 flex flex-col hover:shadow-lg transition">
      <div className="bg-gray-50 rounded flex justify-center py-3 relative">
        <Link to={`/mobile/${idOf(m)}`}><Photo m={m} color={color} className="h-36" /></Link>
        {m.r === 1 && <span className="absolute top-2 left-2 text-xs bg-yellow-200 px-2 rounded">Refurbished</span>}
      </div>
      <span className="text-xs text-gray-500 mt-2">{m.b}</span>
      <h3 className="text-sm font-medium leading-snug"><Link to={`/mobile/${idOf(m)}`}>{m.n}</Link></h3>
      <div className="flex flex-wrap gap-1 mt-2">
        {m.v.map(([c, p], x) => (
          <button key={`${c}-${p}`} onClick={() => setI(x)} className={`text-xs border rounded px-1.5 py-0.5 ${x === i ? 'border-primary-blue text-primary-blue' : 'text-gray-600'}`}>{c}</button>
        ))}
      </div>
      <span className="text-lg font-bold mt-auto pt-2">{rupees(price)}</span>
      <label className="text-xs text-gray-600 flex items-center gap-1 mt-1">
        <input type="checkbox" checked={picked} onChange={() => onPick(idOf(m))} /> Compare
      </label>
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
  const [range, setRange] = useState('All');
  const [picks, setPicks] = useState([]);
  const pick = (id) => setPicks((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 3 ? [...p, id] : p));
  const compared = picks.map((id) => mobiles.find((m) => idOf(m) === id));

  const category = params.get('category');
  const wanted = params.get('brand');
  useEffect(() => { setBrand(brands.includes(wanted) ? wanted : 'All'); }, [wanted]);
  useEffect(() => { setType(types.includes(category) ? category : 'All'); }, [category]);
  useEffect(() => { setLimit(24); }, [type, brand, sort, keyword, range]);

  const list = useMemo(() => {
    const words = (keyword || '').toLowerCase().split(/\s+/).filter(Boolean);
    const out = mobiles.filter((m) =>
      (type === 'All' || (type === 'Refurbished' ? m.r === 1 : type === 'Keypad Phones' ? m.k === 1 : m.k === 0 && m.r === 0)) &&
      (brand === 'All' || m.b === brand) &&
      lowest(m) >= ranges[range][0] && lowest(m) <= ranges[range][1] &&
      words.every((w) => `${m.b} ${m.n} ${m.v.map((v) => v[0]).join(' ')}`.toLowerCase().includes(w)));
    if (sort === 'low') out.sort((a, b) => lowest(a) - lowest(b));
    if (sort === 'high') out.sort((a, b) => lowest(b) - lowest(a));
    return out;
  }, [keyword, type, brand, sort, range]);

  return (
    <section className="w-full max-w-7xl mx-auto px-2 py-4">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <h2 className="text-xl font-medium mr-auto">Hamare Mobiles <span className="text-sm text-gray-500">({list.length} models)</span></h2>
        <select aria-label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="border rounded px-2 py-1 text-sm bg-white">
          <option value="All">Sabhi brands</option>
          {brands.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select aria-label="Price" value={range} onChange={(e) => setRange(e.target.value)} className="border rounded px-2 py-1 text-sm bg-white">
          {Object.keys(ranges).map((r) => <option key={r} value={r}>{r === 'All' ? 'Har price' : r}</option>)}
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
      {compared.length > 0 && (
        <div className="bg-white border rounded-lg p-3 mb-3 overflow-x-auto">
          <div className="flex justify-between mb-2"><b className="text-sm">Compare ({compared.length}/3)</b><button onClick={() => setPicks([])} className="text-xs text-primary-blue">Hatayein</button></div>
          <table className="w-full text-sm text-left">
            <tbody>
              <tr><th className="pr-3">Model</th>{compared.map((m) => <td key={idOf(m)} className="pr-3">{m.b} {m.n}</td>)}</tr>
              <tr><th className="pr-3">Type</th>{compared.map((m) => <td key={idOf(m)} className="pr-3">{typeOf(m)}</td>)}</tr>
              <tr><th className="pr-3">Price se</th>{compared.map((m) => <td key={idOf(m)} className="pr-3 font-bold">{rupees(lowest(m))}</td>)}</tr>
              <tr><th className="pr-3">Colours</th>{compared.map((m) => <td key={idOf(m)} className="pr-3">{m.v.map((v) => v[0]).join(', ')}</td>)}</tr>
            </tbody>
          </table>
        </div>
      )}
      {list.length === 0 && <p className="py-10 text-center text-gray-500">Koi mobile nahi mila.</p>}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
        {list.slice(0, limit).map((m) => <Card key={`${m.b}-${m.n}-${m.k}-${m.r}`} m={m} picked={picks.includes(idOf(m))} onPick={pick} />)}
      </div>
      {limit < list.length && (
        <button onClick={() => setLimit(limit + 24)} className="block mx-auto mt-4 bg-primary-blue text-white px-6 py-2 rounded-sm">Aur dekhen</button>
      )}
      <p className="text-xs text-gray-500 mt-4 text-center">Kuch tasveerein sirf illustration hain. Price aur stock badal sakte hain, kharidne se pehle dukaan par confirm karein.</p>
    </section>
  );
};

export default Catalog;
