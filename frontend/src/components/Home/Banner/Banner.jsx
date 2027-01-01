import { Link } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import './Banner.css';
import heroPhones from '../../../assets/images/hero-phones.svg';

export const PreviousBtn = ({ className, onClick }) => (
  <div className={className} onClick={onClick}><ArrowBackIosIcon /></div>
)

export const NextBtn = ({ className, onClick }) => (
  <div className={className} onClick={onClick}><ArrowForwardIosIcon /></div>
)

const Banner = () => (
  <section className="w-full rounded-sm shadow bg-gradient-to-r from-primary-darkBlue to-primary-blue text-white flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-20 text-center px-4 py-6">
    <div className="flex flex-col items-center">
      <h1 className="text-3xl sm:text-5xl font-bold">Vinit Mobile</h1>
      <p className="mt-3 text-lg">Aapki mobile shop: naye smartphones aur keypad phones</p>
      <Link to="/products" className="mt-5 bg-white text-primary-blue font-medium px-6 py-2 rounded-sm">Mobiles dekhen</Link>
    </div>
    <img className="hidden sm:block sm:h-72" src={heroPhones} alt="Smartphones" />
  </section>
);

export default Banner;
