import { Link, useLocation } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { useCart } from '../Catalog/cart';

const items = [['/', 'Home', HomeIcon], ['/products', 'Mobiles', SmartphoneIcon], ['/cart', 'Cart', ShoppingCartIcon], ['/orders', 'Orders', ReceiptLongIcon]];

// Phone-only navigation; hidden inside the admin area
const BottomNav = () => {
  const { pathname } = useLocation();
  const count = useCart().reduce((s, x) => s + x.qty, 0);
  if (pathname.startsWith('/admin')) return null;
  return (
    <nav aria-label="Main" className="sm:hidden fixed bottom-0 inset-x-0 z-20 bg-white border-t grid grid-cols-4">
      {items.map(([to, label, Icon]) => (
        <Link key={to} to={to} aria-current={pathname === to ? 'page' : undefined} className={`relative h-16 flex flex-col items-center justify-center text-xs font-semibold ${pathname === to ? 'text-primary-blue' : 'text-gray-500'}`}>
          <Icon fontSize="small" />
          {label}
          {to === '/cart' && count > 0 && <span className="absolute top-1.5 left-1/2 ml-2 bg-primary-orange text-white rounded-full px-1.5 text-xxs">{count}</span>}
        </Link>
      ))}
    </nav>
  );
};

export default BottomNav;
