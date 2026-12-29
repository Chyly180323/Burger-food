import { useParams, Link } from 'react-router';
import { menu } from '../data/menu';

export default function FoodDetail({ addToCart }) {
  const { id } = useParams();
  const item = menu.find((m) => m.id === Number(id));

  if (!item) {
    return (
      <section className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="rounded-3xl bg-white p-10 shadow-sm">
          <h2 className="text-2xl font-black text-neutral-900">
            Item not found
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            The menu item you are looking for does not exist.
          </p>
          <Link
            to="/menu"
            className="mt-6 inline-block rounded-full bg-[#b91c1c] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#881313]"
          >
            Back to Menu
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 md:grid-cols-2 md:p-8">
        <img
          src={item.img}
          alt={item.name}
          className={`h-72 w-full rounded-2xl object-cover ${
            !item.available ? 'opacity-65 grayscale-[30%]' : ''
          }`}
        />

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#fde6c4] px-3 py-1 text-xs font-bold text-[#881313]">
              {item.category}
            </span>
            {!item.available && (
              <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                Sold Out
              </span>
            )}
          </div>

          <h1 className="text-3xl font-black text-neutral-900">{item.name}</h1>
          <p className="text-sm leading-relaxed text-neutral-600">{item.desc}</p>
          <p className="text-3xl font-black text-[#b91c1c]">
            ${item.price.toFixed(2)}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              disabled={!item.available}
              onClick={() => addToCart(item)}
              className={`rounded-full px-8 py-3 text-sm font-extrabold transition ${
                item.available
                  ? 'bg-[#ffc700] text-[#5c160e] hover:bg-yellow-400'
                  : 'cursor-not-allowed bg-neutral-200 text-neutral-500'
              }`}
            >
              {item.available ? 'Add to Cart' : 'Sold Out'}
            </button>
            <Link
              to="/menu"
              className="rounded-full bg-neutral-100 px-6 py-3 text-sm font-bold text-neutral-800 hover:bg-neutral-200"
            >
              Back to Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
