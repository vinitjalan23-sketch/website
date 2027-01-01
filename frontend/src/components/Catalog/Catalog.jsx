import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import mobiles, { idOf, typeOf, rupees, lowest } from './data';
import Photo from './Photo';
import CartButton from './CartButton';

const types = ['All', 'Smartphones', 'Keypad Phones', 'Refurbished'];
const brands = [...new Set(mobiles.map((m) => m.b))].sort((a, b) => a.localeCompare(b));

const ranges = { All: [0, Infinity], 'Up to ₹5,000': [0, 5000], '₹5,001 - 10,000': [5001, 10000], '₹10,001 - 20,000': [10001, 20000], '₹20,001 - 40,000': [20001, 40000], 'Above ₹40,000': [40001, Infinity] };

const saved = () => { try { return JSON.parse(localStorage.getItem('vm-wishlist')) || []; } catch (e) { return []; } };

const Card = ({ m, picked, onPick, liked, onLike, row }) => {
  const [i, setI] = useState(0);
  const [color, price] = m.v[i] || m.v[0];
  return (
    <div className={`bg-white border rounded-lg p-3 flex hover:shadow-lg transition ${row ? 'flex-row gap-4 items-center' : 'flex-col'}`}>
      <div className={`bg-gray-50 rounded flex justify-center py-3 relative ${row ? 'w-32 shrink-0' : ''}`}>
        <button onClick={() => onLike(idOf(m))} aria-label="Wishlist" aria-pressed={liked} className={`absolute top-1 right-2 text-xl ${liked ? 'text-red-500' : 'text-gray-400'}`}>{liked ? '♥' : '♡'}</button>
        <Link to={`/mobile/${idOf(m)}`}><Photo m={m} color={color} className="h-36" /></Link>
        {m.r === 1 && <span className="absolute top-2 left-2 text-xs bg-yellow-200 px-2 rounded">Refurbished</span>}
      </div>
      <div className="flex flex-col flex-1">
      <span className="text-xs text-gray-500 mt-2">{m.b}</span>
      <h3 className="text-sm font-medium leading-snug"><Link to={`/mobile/${idOf(m)}`}>{m.n}</Link></h3>
      <div className="flex flex-wrap gap-1 mt-2">
        {m.v.map(([c, p], x) => (
          <button key={`${c}-${p}`} onClick={() => setI(x)} className={`text-xs border rounded px-1.5 py-0.5 ${x === i ? 'border-primary-blue text-primary-blue' : 'text-gray-600'}`}>{c}</button>
        ))}
      </div>
      <span className="text-lg font-bold mt-auto pt-2">{rupees(price)}</span>
      <CartButton id={idOf(m)} color={color} className="text-sm py-1.5 mt-2" />
      <label className="text-xs text-gray-600 flex items-center gap-1 mt-1">
        <input type="checkbox" checked={picked} onChange={() => onPick(idOf(m))} /> Compare
      </label>
      </div>
    </div>
  );
};

const Catalog = () => {
  const { keyword } = useParams();
  const [params] = useSearchParams();
  const [type, setType] = useState('All');
  const [brand, setBrand] = useState('All');
  const [sort, setSort] = useState('popular');
  const [per, setPer] = useState(24);
  const [limit, setLimit] = useState(24);
  const [row, setRow] = useState(false);
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [likes, setLikes] = useState(saved);
  const [onlyLikes, setOnlyLikes] = useState(false);
  const [more, setMore] = useState(false);
  const like = (id) => setLikes((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  useEffect(() => { try { localStorage.setItem('vm-wishlist', JSON.stringify(likes)); } catch (e) { /* private mode */ } }, [likes]);
  const [range, setRange] = useState('All');
  const [picks, setPicks] = useState([]);
  const pick = (id) => setPicks((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 3 ? [...p, id] : p));
  const compared = picks.map((id) => mobiles.find((m) => idOf(m) === id));

  const category = params.get('category');
  const wanted = params.get('brand');
  useEffect(() => { setBrand(brands.includes(wanted) ? wanted : 'All'); }, [wanted]);
  useEffect(() => { setType(types.includes(category) ? category : 'All'); }, [category]);
  useEffect(() => { setLimit(per); }, [per, type, brand, sort, keyword, range, min, max, onlyLikes]);

  const list = useMemo(() => {
    const words = (keyword || '').toLowerCase().split(/\s+/).filter(Boolean);
    const out = mobiles.filter((m) =>
      (type === 'All' || (type === 'Refurbished' ? m.r === 1 : type === 'Keypad Phones' ? m.k === 1 : m.k === 0 && m.r === 0)) &&
      (brand === 'All' || m.b === brand) &&
      (!onlyLikes || likes.includes(idOf(m))) &&
      (!min || lowest(m) >= Number(min)) && (!max || lowest(m) <= Number(max)) &&
      lowest(m) >= ranges[range][0] && lowest(m) <= ranges[range][1] &&
      words.every((w) => `${m.b} ${m.n} ${m.v.map((v) => v[0]).join(' ')}`.toLowerCase().includes(w)));
    if (sort === 'low') out.sort((a, b) => lowest(a) - lowest(b));
    if (sort === 'high') out.sort((a, b) => lowest(b) - lowest(a));
    return out;
  }, [keyword, type, brand, sort, range, min, max, onlyLikes, likes]);

  return (
    <section className="w-full max-w-7xl mx-auto px-2 py-4">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <h2 className="text-xl font-medium mr-auto">Our Mobiles <span className="text-sm text-gray-500">({list.length} models)</span></h2>
        <select aria-label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="border rounded px-2 py-1 text-sm bg-white">
          <option value="All">All brands</option>
          {brands.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select aria-label="Price" value={range} onChange={(e) => setRange(e.target.value)} className="border rounded px-2 py-1 text-sm bg-white">
          {Object.keys(ranges).map((r) => <option key={r} value={r}>{r === 'All' ? 'All prices' : r}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded px-2 py-1 text-sm bg-white">
          <option value="popular">Popular</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      <div className="flex gap-2 mb-3 overflow-x-auto">
        {types.map((t) => (
          <button key={t} onClick={() => setType(t)} className={`shrink-0 whitespace-nowrap text-sm border rounded-full px-3 py-1 ${t === type ? 'bg-primary-blue text-white' : 'bg-white'}`}>{t}</button>
        ))}
      </div>
      <button onClick={() => setMore(!more)} className="sm:hidden border rounded px-3 py-1 mb-2 text-sm bg-white">{more ? 'Hide filters' : 'More filters'}</button>
      <div className={`${more ? 'flex' : 'hidden'} sm:flex flex-wrap items-center gap-2 mb-3 text-sm`}>
        <input type="number" min="0" value={min} onChange={(e) => setMin(e.target.value)} placeholder="Min ₹" aria-label="Min price" className="border rounded px-2 py-1 w-24" />
        <input type="number" min="0" value={max} onChange={(e) => setMax(e.target.value)} placeholder="Max ₹" aria-label="Max price" className="border rounded px-2 py-1 w-24" />
        <button onClick={() => setOnlyLikes(!onlyLikes)} className={`border rounded px-3 py-1 ${onlyLikes ? 'bg-primary-blue text-white' : 'bg-white'}`}>♥ Wishlist ({likes.length})</button>
        <span className="ml-auto flex gap-1">
          <button onClick={() => setRow(false)} className={`border rounded px-3 py-1 ${!row ? 'bg-primary-blue text-white' : 'bg-white'}`}>Grid</button>
          <button onClick={() => setRow(true)} className={`border rounded px-3 py-1 ${row ? 'bg-primary-blue text-white' : 'bg-white'}`}>List</button>
          <select aria-label="Items per page" value={per} onChange={(e) => setPer(Number(e.target.value))} className="border rounded px-2 py-1 bg-white">
            {[24, 48, 96].map((n) => <option key={n} value={n}>Show {n}</option>)}
          </select>
        </span>
      </div>
      {compared.length > 0 && (
        <div className="bg-white border rounded-lg p-3 mb-3 overflow-x-auto">
          <div className="flex justify-between mb-2"><b className="text-sm">Compare ({compared.length}/3)</b><button onClick={() => setPicks([])} className="text-xs text-primary-blue">Clear</button></div>
          <table className="w-full text-sm text-left">
            <tbody>
              <tr><th className="pr-3">Model</th>{compared.map((m) => <td key={idOf(m)} className="pr-3">{m.b} {m.n}</td>)}</tr>
              <tr><th className="pr-3">Type</th>{compared.map((m) => <td key={idOf(m)} className="pr-3">{typeOf(m)}</td>)}</tr>
              <tr><th className="pr-3">Price from</th>{compared.map((m) => <td key={idOf(m)} className="pr-3 font-bold">{rupees(lowest(m))}</td>)}</tr>
              <tr><th className="pr-3">Colours</th>{compared.map((m) => <td key={idOf(m)} className="pr-3">{m.v.map((v) => v[0]).join(', ')}</td>)}</tr>
            </tbody>
          </table>
        </div>
      )}
      {list.length === 0 && <p className="py-10 text-center text-gray-500">No mobiles found.</p>}
      <div className={row ? 'flex flex-col gap-2' : 'grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2'}>
        {list.slice(0, limit).map((m) => <Card key={`${m.b}-${m.n}-${m.k}-${m.r}`} m={m} picked={picks.includes(idOf(m))} onPick={pick} liked={likes.includes(idOf(m))} onLike={like} row={row} />)}
      </div>
      {limit < list.length && (
        <button onClick={() => setLimit(limit + per)} className="block mx-auto mt-4 bg-primary-blue text-white px-6 py-2 rounded-sm">Load more</button>
      )}
      <p className="text-xs text-gray-500 mt-4 text-center">Some images are illustrations only. Prices and stock may change; please confirm at the store before buying.</p>
    </section>
  );
};

export default Catalog;
