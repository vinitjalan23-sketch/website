import { Link } from 'react-router-dom';
import mobiles, { photosOf, photoUrl } from './data';

const count = mobiles.reduce((a, m) => ({ ...a, [m.b]: (a[m.b] || 0) + 1 }), {});
const top = Object.keys(count).sort((a, b) => count[b] - count[a]).slice(0, 16);
const photo = (b) => mobiles.filter((m) => m.b === b).map((m) => photosOf(m)[0]).find(Boolean);
const colours = ['#0f766e', '#4f46e5', '#e11d48', '#d97706', '#0284c7', '#059669'];

const BrandStrip = () => (
  <section className="bg-white border rounded-lg mx-2 p-3">
    <h2 className="font-medium mb-2">Shop by brand</h2>
    <div className="flex gap-2 overflow-x-auto pb-1">
      {top.map((b, i) => (
        <Link key={b} to={`/products?brand=${encodeURIComponent(b)}`} className="shrink-0 w-20 flex flex-col items-center gap-1 text-xs font-medium">
          {photo(b)
            ? <img src={photoUrl(photo(b))} alt="" className="h-14 w-14 object-contain" />
            : <span className={`h-14 w-14 rounded-full flex items-center justify-center text-white text-xl font-bold`} style={{ background: colours[i % colours.length] }}>{b[0].toUpperCase()}</span>}
          {b}
          <span className="text-gray-400 font-normal">{count[b]} models</span>
        </Link>
      ))}
    </div>
  </section>
);

export default BrandStrip;
