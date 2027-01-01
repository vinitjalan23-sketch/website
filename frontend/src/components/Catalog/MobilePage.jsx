import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { byId, idOf, typeOf, rupees, lowest, photosOf, photoUrl, storageOf, variantsOf, SHOP_WHATSAPP } from './data';
import Photo from './Photo';

const MobilePage = () => {
  const { id } = useParams();
  const m = byId(id);
  const [i, setI] = useState(0);
  useEffect(() => { setI(0); window.scrollTo(0, 0); }, [id]);

  if (!m) return <main className="pt-24 text-center">Ye mobile nahi mila. <Link to="/products" className="text-primary-blue">Sabhi mobiles dekhen</Link></main>;
  const [color, price] = m.v[i] || m.v[0];
  const gallery = photosOf(m, color);
  const variants = variantsOf(m);
  const text = `Namaste, mujhe ${m.b} ${m.n} (${color}) ${rupees(price)} ke baare me jaankari chahiye.`;

  return (
    <main className="pt-16">
      <div className="max-w-6xl mx-auto m-4 bg-white border rounded-lg p-4 grid md:grid-cols-5 gap-6">
        <div className={`md:col-span-3 grid gap-3 self-start ${gallery.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {gallery.length === 0 && <div className="bg-gray-50 rounded flex justify-center py-6"><Photo m={m} color={color} className="h-80" /></div>}
          {gallery.map((f) => (
            <a key={f} href={photoUrl(f)} target="_blank" rel="noreferrer" className="bg-gray-50 rounded flex justify-center items-center p-3">
              <img src={photoUrl(f)} alt={`${m.b} ${m.n} ${color}`} className="w-full h-96 object-contain" />
            </a>
          ))}
        </div>
        <div className="md:col-span-2 flex flex-col gap-3">
          <span className="text-sm text-gray-500">{m.b} · {typeOf(m)}</span>
          <h1 className="text-2xl font-medium">{m.n}</h1>
          <span className="text-3xl font-bold">{rupees(price)}</span>
          <div>
            <p className="text-sm text-gray-600 mb-1">Colour: <b>{color}</b></p>
            <div className="flex flex-wrap gap-2">
              {m.v.map(([c, p], x) => (
                <button key={`${c}-${p}`} onClick={() => setI(x)} className={`w-20 flex flex-col items-center gap-1 text-xs border rounded-lg p-1 ${x === i ? 'border-primary-blue text-primary-blue border-2' : 'text-gray-600'}`}>
                  <Photo m={m} color={c} className="h-16" />
                  {c}
                </button>
              ))}
            </div>
          </div>
          {variants.length > 1 && (
            <div>
              <p className="text-sm text-gray-600 mb-1">Storage</p>
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => (
                  <Link key={idOf(v)} to={`/mobile/${idOf(v)}`} className={`border rounded-lg px-3 py-2 text-sm ${idOf(v) === idOf(m) ? 'border-primary-blue border-2' : 'text-gray-600'}`}>
                    <b className="block">{storageOf(v)}</b>{rupees(lowest(v))}
                  </Link>
                ))}
              </div>
            </div>
          )}
          {SHOP_WHATSAPP && <a href={`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="bg-primary-blue text-white text-center rounded-sm px-6 py-3">WhatsApp par order karein</a>}
          <p className="text-xs text-gray-500">Price aur stock badal sakte hain, kharidne se pehle dukaan par confirm karein.</p>
          <Link to="/products" className="text-sm text-primary-blue">← Sabhi mobiles</Link>
        </div>
      </div>
    </main>
  );
};

export default MobilePage;
