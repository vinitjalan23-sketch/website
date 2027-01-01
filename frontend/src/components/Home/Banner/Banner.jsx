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
    <p className="mt-3 text-lg">Mobiles aur accessories, ab online</p>
  </section>
);

export default Banner;
