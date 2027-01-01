import { Link } from 'react-router-dom';
import mobiles from './data';
import Photo from './Photo';
import { photosOf } from './data';

const count = mobiles.reduce((a, m) => ({ ...a, [m.b]: (a[m.b] || 0) + 1 }), {});
const top = Object.keys(count).sort((a, b) => count[b] - count[a]).slice(0, 16);
const face = (b) => {
  const own = mobiles.filter((m) => m.b === b);
  return own.find((m) => photosOf(m).length) || own.find((m) => m.k === 0) || own[0];
};

const BrandStrip = () => (
  <div className="bg-white border rounded-lg mx-2 p-2 flex gap-2 overflow-x-auto">
    {top.map((b) => {
      const m = face(b);
      return (
        <Link key={b} to={`/products?brand=${encodeURIComponent(b)}`} className="shrink-0 w-24 flex flex-col items-center gap-1 text-xs font-medium py-1">
          <Photo m={m} color={m.v[0][0]} className="h-20" />
          {b}
        </Link>
      );
    })}
  </div>
);

export default BrandStrip;
