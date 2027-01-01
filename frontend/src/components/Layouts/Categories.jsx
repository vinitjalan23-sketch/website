import { Link } from 'react-router-dom';

const catNav = [["Mobiles", "📱"], ["Electronics", "🎧"], ["Appliances", "📺"]];

const Categories = () => (
  <section className="hidden sm:block bg-white mt-10 mb-4 min-w-full px-12 py-3 shadow">
    <div className="flex items-center justify-center gap-16">
      {catNav.map(([name, icon]) => (
        <Link to={`/products?category=${name}`} className="flex flex-col gap-1 items-center p-2" key={name}>
          <span className="text-4xl">{icon}</span>
          <span className="text-sm text-gray-800 font-medium">{name}</span>
        </Link>
      ))}
    </div>
  </section>
);

export default Categories;
