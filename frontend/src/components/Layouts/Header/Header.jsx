import Searchbar from './Searchbar';
import PrimaryDropDownMenu from './PrimaryDropDownMenu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useCart } from '../../Catalog/cart';

const Header = () => {

  const { isAuthenticated, user } = useSelector((state) => state.user);
  const [open, setOpen] = useState(false);
  const count = useCart().reduce((s, x) => s + x.qty, 0);

  return (
    <header className="bg-primary-darkBlue fixed top-0 py-2.5 w-full z-20 shadow-lg">

      {/* <!-- navbar container --> */}
      <div className="w-full sm:w-9/12 px-1 sm:px-4 m-auto flex justify-between items-center relative">

        {/* <!-- logo & search container --> */}
        <div className="flex items-center flex-1 min-w-0">
          <Link className="mr-1 sm:mr-4 text-white text-lg font-extrabold whitespace-nowrap" to="/">Vinit Mobile</Link>

          <Searchbar />
        </div>
        {/* <!-- logo & search container --> */}

        <div className="flex items-center gap-2 sm:gap-6 ml-2 relative">
          <Link to="/products" className="hidden sm:block text-white font-medium whitespace-nowrap">All Mobiles</Link>
          <Link to="/cart" className="hidden sm:block text-white font-medium whitespace-nowrap">Cart{count > 0 && <span className="ml-1 bg-white text-primary-blue rounded-full px-1.5 text-xs">{count}</span>}</Link>
          {isAuthenticated ? (
            <button type="button" className="flex items-center gap-1 text-white font-medium" onClick={() => setOpen(!open)}>
              {user.name && user.name.split(" ", 1)}
              {open ? <ExpandLessIcon sx={{ fontSize: "16px" }} /> : <ExpandMoreIcon sx={{ fontSize: "16px" }} />}
            </button>
          ) : (
            <Link to="/login" className="px-3 sm:px-6 py-0.5 text-primary-blue bg-white font-medium rounded-full">Login</Link>
          )}
          {open && isAuthenticated && <PrimaryDropDownMenu setTogglePrimaryDropDown={setOpen} user={user} />}
        </div>

      </div>
      {/* <!-- navbar container --> */}
    </header>
  )
};

export default Header;
