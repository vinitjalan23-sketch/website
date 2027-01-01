import { Link } from 'react-router-dom';
import { addToCart, useCart } from './cart';

const CartButton = ({ id, color, className = '' }) => {
  const added = useCart().some((x) => x.id === id && x.color === color);
  const base = `block text-center rounded-sm font-medium ${className}`;
  return added
    ? <Link to="/cart" className={`${base} border border-primary-blue text-primary-blue`}>Go to Cart</Link>
    : <button type="button" onClick={() => addToCart(id, color)} className={`${base} bg-primary-orange text-white`}>Add to Cart</button>;
};

export default CartButton;
