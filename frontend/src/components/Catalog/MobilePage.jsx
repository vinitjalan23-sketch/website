import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { byId, typeOf, rupees, SHOP_WHATSAPP } from './data';
import Photo from './Photo';

const MobilePage = () => {
  const { id } = useParams();
  const m = byId(id);
  const [i, setI] = useState(0);
  useEffect(() => { setI(0); window.scrollTo(0, 0); }, [id]);

  if (!m) return <main className="pt-24 text-center">Ye mobile nahi mila. <Link to="/products" className="text-primary-blue">Sabhi mobiles dekhen</Link></main>;
  const [color, price] = m.v[i] || m.v[0];
  const text = `Namaste, mujhe ${m.b} ${m.n} (${color}) ${rupees(price)} ke baare me jaankari chahiye.`;

  return (
    <main className="pt-16">
      <div className="max-w-4xl mx-auto m-4 bg-white border rounded-lg p-4 grid sm:grid-cols-2 gap-6">
        <div className="bg-gray-50 rounded flex justify-center items-center py-6">
          <Photo m={m} color={color} className="h-80" />
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-sm text-gray-500">{m.b} · {typeOf(m)}</span>
          <h1 className="text-2xl font-medium">{m.n}</h1>
          <span className="text-3xl font-bold">{rupees(price)}</span>
          <div>
            <p className="text-sm text-gray-600 mb-1">Colour: {color}</p>
            <div className="flex flex-wrap gap-2">
              {m.v.map(([c, p], x) => (
                <button key={`${c}-${p}`} onClick={() => setI(x)} className={`text-sm border rounded px-3 py-1 ${x === i ? 'border-primary-blue text-primary-blue' : 'text-gray-600'}`}>{c}</button>
              ))}
            </div>
          </div>
          {SHOP_WHATSAPP && <a href={`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="bg-primary-blue text-white text-center rounded-sm px-6 py-3">WhatsApp par order karein</a>}
          <p className="text-xs text-gray-500">Price aur stock badal sakte hain, kharidne se pehle dukaan par confirm karein.</p>
          <Link to="/products" className="text-sm text-primary-blue">← Sabhi mobiles</Link>
        </div>
      </div>
    </main>
  );
};

export default MobilePage;
