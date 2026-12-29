import { Link } from 'react-router';

export default function FoodCard({ item, addToCart }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md">
      <div className="relative p-3">
        {item.available ? (
          <span className="absolute left-5 top-5 rounded-full bg-[#b91c1c] px-3 py-0.5 text-xs font-bold text-white">
            {item.badge}
          </span>
        ) : (
          <span className="absolute left-5 top-5 rounded-full bg-red-600 px-3 py-0.5 text-xs font-bold text-white">
            Sold Out
          </span>
        )}
        <img
          src={item.img}
          alt={item.name}
          className={`h-52 w-full rounded-xl object-cover ${
            !item.available ? 'opacity-65 grayscale-[30%]' : ''
          }`}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between px-4 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#b91c1c]">
            {item.category}
          </p>
          <h3 className="mt-0.5 text-lg font-extrabold text-neutral-900">
            {item.name}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-neutral-500">
            {item.desc}
          </p>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xl font-black text-neutral-900">
              ${item.price.toFixed(2)}
            </span>
            <Link
              to={`/menu/${item.id}`}
              className="text-xs font-bold text-[#b91c1c] hover:underline"
            >
              View details →
            </Link>
          </div>

          <button
            disabled={!item.available}
            onClick={() => addToCart(item)}
            className={`w-full rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
              item.available
                ? 'bg-[#ffc700] text-[#5c160e] hover:bg-yellow-400 active:scale-95'
                : 'cursor-not-allowed bg-neutral-200 text-neutral-500'
            }`}
          >
            {item.available ? 'Add to Cart' : 'Sold Out'}
          </button>
        </div>
      </div>
    </div>
  );
}
