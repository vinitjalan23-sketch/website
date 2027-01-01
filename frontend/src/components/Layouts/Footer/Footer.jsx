import { useLocation } from 'react-router-dom';

const Footer = () => {
  const { pathname } = useLocation();
  if (pathname.split("/", 2).includes("admin")) return null;
  return (
    <footer className="mt-20 w-full py-8 px-4 sm:px-12 bg-primary-darkBlue text-white text-sm text-center">
      <p className="font-medium">Vinit Mobile</p>
      <p className="mt-2">&copy; {new Date().getFullYear()} Vinit Mobile</p>
    </footer>
  );
};

export default Footer;
