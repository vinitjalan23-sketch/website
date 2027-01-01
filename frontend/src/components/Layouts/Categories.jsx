import { Link } from 'react-router-dom';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import DialpadIcon from '@mui/icons-material/Dialpad';
import AutorenewIcon from '@mui/icons-material/Autorenew';

const catNav = [
  ['Smartphones', SmartphoneIcon, 'bg-indigo-50 text-indigo-600'],
  ['Keypad Phones', DialpadIcon, 'bg-yellow-50 text-yellow-700'],
  ['Refurbished', AutorenewIcon, 'bg-green-50 text-green-700'],
];
const budgets = ['Up to ₹5,000', '₹5,001 - 10,000', '₹10,001 - 20,000', '₹20,001 - 40,000', 'Above ₹40,000'];

const Categories = () => (
  <section className="w-full max-w-7xl mx-auto">
    <div className="grid grid-cols-3 gap-2 sm:gap-4">
      {catNav.map(([name, Icon, tone]) => (
        <Link to={`/products?category=${name}`} key={name} className="lift bg-white rounded-2xl border p-3 sm:p-5 flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          <span className={`h-12 w-12 rounded-full flex items-center justify-center ${tone}`}><Icon /></span>
          <span className="text-xs sm:text-base font-semibold text-center">{name}</span>
        </Link>
      ))}
    </div>
    <h2 className="font-bold mt-4 mb-2">Shop by budget</h2>
    <div className="flex gap-2 overflow-x-auto no-scrollbar">
      {budgets.map((b) => (
        <Link key={b} to={`/products?price=${encodeURIComponent(b)}`} className="shrink-0 bg-white border rounded-full px-4 py-2 text-sm font-semibold hover:border-primary-blue hover:text-primary-blue">{b}</Link>
      ))}
    </div>
  </section>
);

export default Categories;
