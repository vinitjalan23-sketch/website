import axios from 'axios';
import { useEffect, useState } from 'react';
import MetaData from '../Layouts/MetaData';
import OrderCard from '../Catalog/OrderCard';
import { rupees } from '../Catalog/data';

const statuses = ['Pending', 'Confirmed', 'Ready for pickup', 'Completed', 'Cancelled'];

// summary = true shows the counts (dashboard), the list is shown on both pages
const VmOrders = ({ summary }) => {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const load = () => axios.get('/api/v1/admin/vm-orders')
    .then(({ data }) => { setOrders(data.orders); setError(''); })
    .catch((e) => setError(e.response?.data?.message || 'Could not load orders.'));
  useEffect(() => { load(); }, []);
  const setStatus = async (id, status) => {
    try { await axios.put(`/api/v1/admin/vm-orders/${id}`, { status }); await load(); } catch (e) { setError(e.response?.data?.message || 'Could not update.'); }
  };

  const all = orders || [];
  const count = (s) => all.filter((o) => o.status === s).length;
  const sum = (s) => all.filter((o) => o.status === s).reduce((t, o) => t + o.total, 0);
  const shown = all.filter((o) => (filter === 'All' || o.status === filter) &&
    `${o.name} ${o.phone} ${o._id.slice(-6)}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <MetaData title="Admin Orders | Vinit Mobile" />
      {summary && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[['Total orders', all.length], ['Pending', count('Pending')], ['Ready for pickup', count('Ready for pickup')], ['Completed sales', rupees(sum('Completed'))]].map(([label, value]) => (
            <div key={label} className="bg-white border rounded-lg p-3">
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-2xl font-bold">{value}</p>
            </div>
          ))}
        </div>
      )}
      <div>
        <div className="flex flex-wrap gap-2 mb-3">
          <h1 className="text-xl font-medium mr-auto">Orders</h1>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, phone or order no." aria-label="Search orders" className="border rounded px-2 py-1 text-sm" />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Status filter" className="border rounded px-2 py-1 text-sm bg-white">
            <option>All</option>
            {statuses.map((s) => <option key={s}>{s}</option>)}
          </select>
          <button type="button" onClick={load} className="border rounded px-3 py-1 text-sm bg-white">Refresh</button>
        </div>
        {error && <p role="alert" className="text-sm text-red-600 mb-2">{error}</p>}
        {orders && shown.length === 0 && <p className="text-gray-500">No orders.</p>}
        {shown.map((o) => (
          <OrderCard key={o._id} order={o}>
            <div className="flex flex-wrap items-center gap-2 text-sm mt-2">
              <span className="mr-auto">{o.name} · <a href={`tel:${o.phone}`} className="text-primary-blue">{o.phone}</a></span>
              <label>Status{' '}
                <select value={o.status} onChange={(e) => setStatus(o._id, e.target.value)} className="border rounded px-2 py-1 bg-white">
                  {statuses.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
            </div>
            {o.note && <p className="text-xs text-gray-500 mt-1">Note: {o.note}</p>}
          </OrderCard>
        ))}
      </div>
    </>
  );
};

export default VmOrders;
