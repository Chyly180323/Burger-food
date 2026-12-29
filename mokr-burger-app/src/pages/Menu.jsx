import { useState } from 'react';
import { Search } from 'lucide-react';
import { menu } from '../data/menu';
import FoodCard from '../components/FoodCard';

export default function Menu({ addToCart }) {
  const [search, setSearch] = useState('');

  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-black text-neutral-900">Our Menu</h1>
          <p className="text-sm text-neutral-600">
            Browse our burgers, combos, sides, and refreshing drinks.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu..."
            className="w-full rounded-full border border-neutral-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#b91c1c] focus:ring-2 focus:ring-[#b91c1c]/20"
          />
        </div>
      </div>

      {filteredMenu.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <p className="text-lg font-bold text-neutral-700">No food found</p>
          <p className="mt-1 text-sm text-neutral-500">
            Try searching for another burger, side, or drink.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMenu.map((item) => (
            <FoodCard key={item.id} item={item} addToCart={addToCart} />
          ))}
        </div>
      )}
    </section>
  );
}
