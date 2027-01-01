import { rupees } from './data';

const colors = { Pending: 'bg-yellow-100 text-yellow-800', Confirmed: 'bg-blue-100 text-blue-800', 'Ready for pickup': 'bg-purple-100 text-purple-800', Completed: 'bg-green-100 text-green-800', Cancelled: 'bg-gray-200 text-gray-600' };

const OrderCard = ({ order, children }) => (
  <div className="bg-white border rounded-lg p-3 mb-2">
    <div className="flex justify-between items-center gap-2 text-sm">
      <span className="text-gray-500">#{order._id.slice(-6).toUpperCase()} · {new Date(order.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
      <span className={`rounded px-2 py-0.5 text-xs whitespace-nowrap ${colors[order.status] || ''}`}>{order.status}</span>
    </div>
    {order.items.map((x) => (
      <div key={`${x.id}-${x.color}`} className="flex justify-between gap-3 text-sm mt-1">
        <span>{x.brand} {x.model} ({x.color}) × {x.qty}</span>
        <span className="whitespace-nowrap">{rupees(x.price * x.qty)}</span>
      </div>
    ))}
    <div className="font-bold text-right border-t mt-2 pt-1">Total {rupees(order.total)}</div>
    {children}
  </div>
);

export default OrderCard;
