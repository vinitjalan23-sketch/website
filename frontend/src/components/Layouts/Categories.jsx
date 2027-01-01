import { Link } from 'react-router-dom';

const catNav = [
  ["Smartphones", "📱"], ["Keypad Phones", "📞"], ["Tablets", "💻"],
  ["Smart Watches", "⌚"], ["Audio", "🎧"], ["Accessories", "🔌"],
];

const Categories = () => (
  <section className="bg-white mt-16 sm:mt-14 mb-2 min-w-full px-2 sm:px-12 py-3 shadow">
    <div className="grid grid-cols-3 sm:flex sm:justify-center gap-2 sm:gap-12">
      {catNav.map(([name, icon]) => (
        <Link to={`/products?category=${name}`} className="flex flex-col gap-1 items-center p-2" key={name}>
          <span className="text-4xl">{icon}</span>
          <span className="text-sm text-gray-800 font-medium text-center">{name}</span>
        </Link>
      ))}
    </div>
  </section>
);

export default Categories;
