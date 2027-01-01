import { Link } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { addToCart, useCart } from './cart';

const CartButton = ({ id, color, className = '' }) => {
  const { enqueueSnackbar } = useSnackbar();
  const added = useCart().some((x) => x.id === id && x.color === color);
  const base = `block text-center rounded-full font-semibold ${className}`;
  return added
    ? <Link to="/cart" className={`${base} border border-primary-blue text-primary-blue`}>Go to Cart</Link>
    : <button type="button" onClick={() => { addToCart(id, color); enqueueSnackbar('Added to cart', { variant: 'success', autoHideDuration: 2000 }); }} className={`${base} bg-primary-orange text-white`}>Add to Cart</button>;
};

export default CartButton;
