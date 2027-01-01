import Searchbar from './Searchbar';
import { Link } from 'react-router-dom';

const Header = () => {

  return (
    <header className="bg-primary-blue fixed top-0 py-2.5 w-full z-10">

      {/* <!-- navbar container --> */}
      <div className="w-full sm:w-9/12 px-1 sm:px-4 m-auto flex justify-between items-center relative">

        {/* <!-- logo & search container --> */}
        <div className="flex items-center flex-1">
          <Link className="mr-1 sm:mr-4 text-white text-lg font-bold whitespace-nowrap" to="/">Vinit Mobile</Link>

          <Searchbar />
        </div>
        {/* <!-- logo & search container --> */}

        <Link to="/products" className="ml-2 text-white font-medium whitespace-nowrap">Sabhi Mobiles</Link>

      </div>
      {/* <!-- navbar container --> */}
    </header>
  )
};

export default Header;
