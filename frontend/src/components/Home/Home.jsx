import Categories from '../Layouts/Categories';
import Banner from './Banner/Banner';
import Catalog from '../Catalog/Catalog';
import MetaData from '../Layouts/MetaData';

const Home = () => (
  <>
    <MetaData title="Vinit Mobile | Mobile Shop" />
    <Categories />
    <main className="flex flex-col gap-3 px-2">
      <Banner />
      <Catalog />
    </main>
  </>
);

export default Home;
