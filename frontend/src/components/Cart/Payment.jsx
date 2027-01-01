import MetaData from '../Layouts/MetaData';
import { Link } from 'react-router-dom';

const Payment = () => (
  <>
    <MetaData title="Payment | Vinit Mobile" />
    <main className="w-full mt-20">
      <div className="bg-white shadow p-8 w-11/12 sm:w-1/2 m-auto text-center">
        <h1 className="text-xl font-medium">Online payment is currently unavailable</h1>
        <p className="mt-2 text-sm text-gray-600">This website is still being tested. No money is collected here.</p>
        <Link to="/" className="inline-block mt-4 text-primary-blue font-medium">Go to home page</Link>
      </div>
    </main>
  </>
);

export default Payment;
