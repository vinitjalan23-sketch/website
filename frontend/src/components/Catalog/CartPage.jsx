import { Link } from 'react-router-dom';
import MetaData from '../Layouts/MetaData';
import { byId, rupees, SHOP_WHATSAPP } from './data';
import Photo from './Photo';
import { removeFromCart, setQty, useCart } from './cart';

const CartPage = () => {
  const lines = useCart().map((x) => {
    const m = byId(x.id);
    const v = m && m.v.find(([c]) => c === x.color);
    return v ? { ...x, m, price: v[1] } : null;
  }).filter(Boolean);
  const count = lines.reduce((s, x) => s + x.qty, 0);
  const total = lines.reduce((s, x) => s + x.qty * x.price, 0);
  const text = `Hello, I would like to order:\n${lines.map((x) => `${x.m.b} ${x.m.n} (${x.color}) x ${x.qty} - ${rupees(x.price * x.qty)}`).join('\n')}\nTotal: ${rupees(total)}`;

  return (
    <main className="pt-16">
      <MetaData title="Shopping Cart | Vinit Mobile" />
      <div className="max-w-4xl mx-auto px-2 py-4">
        <h1 className="text-xl font-medium mb-3">My Cart ({count})</h1>
        {lines.length === 0 ? (
          <div className="bg-white border rounded-lg p-8 text-center">
            <p className="text-gray-500 mb-3">Your cart is empty.</p>
            <Link to="/products" className="inline-block bg-primary-blue text-white px-6 py-2 rounded-sm">Browse mobiles</Link>
          </div>
        ) : (
          <>
            {lines.map((x) => (
              <div key={`${x.id}-${x.color}`} className="bg-white border rounded-lg p-3 mb-2 flex gap-3 items-center">
                <Link to={`/mobile/${x.id}`} className="w-20 shrink-0 flex justify-center"><Photo m={x.m} color={x.color} className="h-24" /></Link>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">{x.m.b}</p>
                  <p className="text-sm font-medium">{x.m.n}</p>
                  <p className="text-xs text-gray-600">Colour: {x.color}</p>
                  <p className="font-bold">{rupees(x.price * x.qty)}</p>
                  <div className="flex items-center gap-2 mt-1 text-sm">
                    <button type="button" aria-label="Decrease quantity" onClick={() => setQty(x.id, x.color, x.qty - 1)} className="border rounded w-7 h-7">−</button>
                    <span>{x.qty}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => setQty(x.id, x.color, x.qty + 1)} className="border rounded w-7 h-7">+</button>
                    <button type="button" onClick={() => removeFromCart(x.id, x.color)} className="ml-3 text-primary-blue">Remove</button>
                  </div>
                </div>
              </div>
            ))}
            <div className="bg-white border rounded-lg p-4 mt-3">
              <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{rupees(total)}</span></div>
              <p className="text-xs text-gray-500 mt-2">Pay at the store; online payment is not available. Prices and stock may change; please confirm at the store before buying.</p>
              <Link to="/checkout" className="block text-center bg-primary-orange text-white font-medium rounded-sm py-3 mt-3">Place Order</Link>
              {SHOP_WHATSAPP && <a href={`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="block text-center bg-primary-blue text-white rounded-sm py-3 mt-3">Order on WhatsApp</a>}
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default CartPage;
