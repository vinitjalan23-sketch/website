import { Link } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import './Banner.css';

export const PreviousBtn = ({ className, onClick }) => (
  <div className={className} onClick={onClick}><ArrowBackIosIcon /></div>
)

export const NextBtn = ({ className, onClick }) => (
  <div className={className} onClick={onClick}><ArrowForwardIosIcon /></div>
)

const Banner = () => (
  <section className="h-44 sm:h-72 w-full rounded-sm shadow bg-gradient-to-r from-primary-darkBlue to-primary-blue text-white flex flex-col justify-center items-center text-center px-4">
    <h1 className="text-3xl sm:text-5xl font-bold">Vinit Mobile</h1>
    <p className="mt-3 text-lg">Aapki mobile shop: smartphones, watches aur accessories</p>
    <Link to="/products" className="mt-5 bg-white text-primary-blue font-medium px-6 py-2 rounded-sm">Mobiles dekhen</Link>
  </section>
);

export default Banner;
