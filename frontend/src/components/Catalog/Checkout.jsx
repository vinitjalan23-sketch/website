import axios from 'axios';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import MetaData from '../Layouts/MetaData';
import { byId, rupees } from './data';
import { removeFromCart, useCart } from './cart';

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);
  const lines = useCart().map((x) => {
    const m = byId(x.id);
    const v = m && m.v.find(([c]) => c === x.color);
    return v ? { ...x, m, price: v[1] } : null;
  }).filter(Boolean);
  const [name, setName] = useState((user && user.name) || '');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const total = lines.reduce((s, x) => s + x.qty * x.price, 0);

  const place = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      await axios.post('/api/v1/vm-orders', { name, phone, note, items: lines.map(({ id, color, qty }) => ({ id, color, qty })) });
      lines.forEach((x) => removeFromCart(x.id, x.color));
      navigate('/orders?placed=1');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place the order. Please try again.');
      setBusy(false);
    }
  };

  return (
    <main className="pt-16">
      <MetaData title="Place Order | Vinit Mobile" />
      <div className="max-w-xl mx-auto px-2 py-4">
        <h1 className="text-xl font-medium mb-3">Place Order</h1>
        {lines.length === 0 ? (
          <p className="bg-white border rounded-lg p-6 text-center">Your cart is empty. <Link to="/products" className="text-primary-blue">Browse mobiles</Link></p>
        ) : (
          <form onSubmit={place} className="bg-white border rounded-lg p-4 flex flex-col gap-3">
            {lines.map((x) => (
              <div key={`${x.id}-${x.color}`} className="flex justify-between gap-3 text-sm">
                <span>{x.m.b} {x.m.n} ({x.color}) × {x.qty}</span>
                <span className="font-medium whitespace-nowrap">{rupees(x.price * x.qty)}</span>
              </div>
            ))}
            <div className="flex justify-between font-bold border-t pt-2"><span>Total</span><span>{rupees(total)}</span></div>
            <label className="text-sm">Your name
              <input required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} className="block w-full border rounded px-3 py-2 mt-1" />
            </label>
            <label className="text-sm">Mobile number
              <input required type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="10-digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} className="block w-full border rounded px-3 py-2 mt-1" />
            </label>
            <label className="text-sm">Note (optional)
              <textarea maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} className="block w-full border rounded px-3 py-2 mt-1" />
            </label>
            <fieldset className="border rounded p-3 text-sm">
              <legend className="px-1 font-medium">Payment</legend>
              <label className="flex items-center gap-2"><input type="radio" name="payment" defaultChecked /> Pay at store</label>
              <label className="flex items-center gap-2 mt-2 text-gray-400"><input type="radio" name="payment" disabled /> Online payment (not available yet)</label>
            </fieldset>
            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            <p className="text-xs text-gray-500">Pick up your mobile at the store. Please wait for the store to confirm price and stock.</p>
            <button disabled={busy} className="bg-primary-orange text-white rounded-sm py-3 font-medium">{busy ? 'Placing order...' : 'Place Order'}</button>
          </form>
        )}
      </div>
    </main>
  );
};

export default Checkout;
