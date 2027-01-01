import Categories from '../Layouts/Categories';
import Banner from './Banner/Banner';
import Catalog from '../Catalog/Catalog';
import BrandStrip from '../Catalog/BrandStrip';
import MetaData from '../Layouts/MetaData';

const steps = [['Choose', 'Pick a model and colour, then add it to your cart.'], ['Order', 'Log in and place the order with your mobile number.'], ['Collect', 'After the store confirms, pick it up and pay there.']];

const Home = () => (
  <>
    <MetaData title="Vinit Mobile | Mobile Shop" />
    <main className="flex flex-col gap-4 px-2 pt-20">
      <Banner />
      <Categories />
      <BrandStrip />
      <section className="w-full max-w-7xl mx-auto grid sm:grid-cols-3 gap-2 sm:gap-4">
        {steps.map(([title, text], i) => (
          <div key={title} className="bg-white border rounded-2xl p-4 flex gap-3">
            <span className="h-8 w-8 shrink-0 rounded-full bg-primary-blue text-white font-bold flex items-center justify-center">{i + 1}</span>
            <p className="text-sm text-gray-600"><b className="block text-gray-900">{title}</b>{text}</p>
          </div>
        ))}
      </section>
      <Catalog />
    </main>
  </>
);

export default Home;
