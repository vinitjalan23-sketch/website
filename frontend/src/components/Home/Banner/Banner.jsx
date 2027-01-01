import { Link } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import mobiles from '../../Catalog/data';
import PhoneArt from '../../Catalog/PhoneArt';

// Used by the product page sliders
export const PreviousBtn = ({ className, onClick }) => (
  <div className={className} onClick={onClick}><ArrowBackIosIcon /></div>
);
export const NextBtn = ({ className, onClick }) => (
  <div className={className} onClick={onClick}><ArrowForwardIosIcon /></div>
);

const brandCount = new Set(mobiles.map((m) => m.b)).size;
const colourCount = mobiles.reduce((s, m) => s + m.v.length, 0);

const Banner = () => (
  <section className="w-full max-w-7xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-primary-darkBlue to-primary-blue text-white grid md:grid-cols-2 items-center gap-4 px-6 sm:px-12 py-8 sm:py-12">
    <div>
      <span className="inline-block text-xs font-semibold bg-white/10 rounded-full px-3 py-1">Smartphones · Keypad phones · Refurbished</span>
      <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">Find your next phone at Vinit Mobile</h1>
      <p className="mt-3 text-sm sm:text-base text-white/80">Compare models, pick your colour and order online. Pick up and pay at the store.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/products" className="bg-primary-orange text-white font-semibold px-6 py-3 rounded-full">Browse mobiles</Link>
        <Link to="/orders" className="border border-white/40 hover:bg-white/10 font-semibold px-6 py-3 rounded-full">Track my order</Link>
      </div>
      <dl className="mt-8 flex gap-8">
        {[[mobiles.length, 'Models'], [brandCount, 'Brands'], [colourCount, 'Colour options']].map(([n, l]) => (
          <div key={l}><dt className="text-2xl font-extrabold">{n}</dt><dd className="text-xs text-white/70">{l}</dd></div>
        ))}
      </dl>
    </div>
    <div aria-hidden="true" className="hidden md:flex justify-center items-end gap-4">
      <PhoneArt color="Gold" className="h-56 -rotate-6 drop-shadow-2xl" />
      <PhoneArt color="Blue" className="h-72 float drop-shadow-2xl" />
      <PhoneArt color="Purple" className="h-56 rotate-6 drop-shadow-2xl" />
    </div>
  </section>
);

export default Banner;
