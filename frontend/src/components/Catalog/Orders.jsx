import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import MetaData from '../Layouts/MetaData';
import OrderCard from './OrderCard';

const Orders = () => {
  const [params] = useSearchParams();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  const load = () => axios.get('/api/v1/vm-orders')
    .then(({ data }) => setOrders(data.orders))
    .catch((e) => setError(e.response?.data?.message || 'Could not load orders.'));
  useEffect(() => { load(); }, []);
  const cancel = async (id) => {
    if (!window.confirm('Cancel this order?')) return;
    try { await axios.put(`/api/v1/vm-orders/${id}/cancel`); } catch (e) { setError(e.response?.data?.message || 'Could not cancel.'); }
    load();
  };

  return (
    <main className="pt-16">
      <MetaData title="My Orders | Vinit Mobile" />
      <div className="max-w-xl mx-auto px-2 py-4">
        <h1 className="text-xl font-medium mb-3">My Orders</h1>
        {params.get('placed') && <p className="bg-green-100 text-green-800 rounded p-3 mb-3 text-sm">Your order has been placed. The store will confirm it.</p>}
        {error && <p role="alert" className="text-sm text-red-600 mb-2">{error}</p>}
        {!orders && !error && <p className="text-gray-500">Loading...</p>}
        {orders && orders.length === 0 && <p className="bg-white border rounded-lg p-6 text-center">No orders yet. <Link to="/products" className="text-primary-blue">Browse mobiles</Link></p>}
        {orders && orders.map((o) => (
          <OrderCard key={o._id} order={o}>
            {o.status === 'Pending' && <button type="button" onClick={() => cancel(o._id)} className="text-sm text-red-600">Cancel order</button>}
          </OrderCard>
        ))}
      </div>
    </main>
  );
};

export default Orders;
