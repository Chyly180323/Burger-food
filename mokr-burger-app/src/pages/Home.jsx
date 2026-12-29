import { useNavigate } from 'react-router';
import { Flame, Clock, Truck } from 'lucide-react';
import { menu } from '../data/menu';
import FoodCard from '../components/FoodCard';

const categories = [
  {
    id: 1,
    title: 'Signature Burgers',
    bg: 'bg-[#b91c1c]',
    text: 'text-white',
    pointer: 'border-t-[#b91c1c]',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 2,
    title: 'Combo Deals',
    bg: 'bg-[#ffc700]',
    text: 'text-[#881313]',
    pointer: 'border-t-[#ffc700]',
    img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 3,
    title: 'Crispy Fries',
    bg: 'bg-[#b91c1c]',
    text: 'text-white',
    pointer: 'border-t-[#b91c1c]',
    img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80',
  },
];

export default function Home({ addToCart }) {
  const navigate = useNavigate();
  const featured = menu.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#b91c1c] via-[#a31616] to-[#7f1010] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <div className="space-y-5 text-center md:text-left">
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Order Your <br /> Favorites in <br /> Minutes.
            </h1>
            <p className="mx-auto max-w-md text-sm text-red-100 sm:text-base md:mx-0">
              Freshly grilled burgers, crispy golden fries, and ice-cold drinks
              delivered hot right to your doorstep.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigate('/menu')}
                className="inline-block rounded-full bg-[#ffc700] px-8 py-3 text-sm font-extrabold text-[#5c160e] shadow-md transition hover:bg-yellow-300"
              >
                Order Now
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85"
              alt="Delicious Cheeseburger"
              className="w-full max-w-md rounded-3xl object-cover shadow-2xl ring-4 ring-white/10"
            />
          </div>
        </div>
        <div className="absolute -bottom-4 left-1/2 h-0 w-0 -translate-x-1/2 border-l-[24px] border-r-[24px] border-t-[16px] border-l-transparent border-r-transparent border-t-[#8f1313]" />
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
        {/* Category Highlight Row */}
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigate('/menu')}
              className={`relative flex cursor-pointer flex-col items-center rounded-2xl p-4 shadow-md transition hover:-translate-y-1 ${cat.bg} ${cat.text}`}
            >
              <img
                src={cat.img}
                alt={cat.title}
                className="h-36 w-full rounded-xl object-cover"
              />
              <h2 className="mt-3 text-lg font-extrabold">{cat.title}</h2>
              <div
                className={`absolute -bottom-3 left-1/2 h-0 w-0 -translate-x-1/2 border-l-[12px] border-r-[12px] border-t-[12px] border-l-transparent border-r-transparent ${cat.pointer}`}
              />
            </div>
          ))}
        </section>

        {/* Featured Items */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-black text-neutral-900">
              Popular Picks
            </h2>
            <button
              onClick={() => navigate('/menu')}
              className="text-sm font-bold text-[#b91c1c] hover:underline"
            >
              View full menu →
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <FoodCard key={item.id} item={item} addToCart={addToCart} />
            ))}
          </div>
        </section>

        {/* Bottom 2-Column Promo Row */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="grid items-center gap-6 rounded-3xl bg-[#fde6c4] p-6 shadow-sm sm:grid-cols-2 lg:col-span-2 lg:p-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-black text-neutral-900">
                Order For <br /> The Burgers.
              </h2>
              <img
                src="https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=500&q=80"
                alt="Fast Delivery"
                className="h-44 w-full rounded-2xl object-cover shadow"
              />
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#b91c1c] shadow-sm">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900">Freshly Grilled</h3>
                  <p className="text-xs text-neutral-600">
                    Every patty is cooked to order with quality ingredients.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#b91c1c] shadow-sm">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900">30-Min Delivery</h3>
                  <p className="text-xs text-neutral-600">
                    Fast doorstep delivery while your fries are still crispy.
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate('/menu')}
                className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#881313]"
              >
                <Truck className="h-4 w-4" />
                Order Now
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between rounded-3xl bg-gradient-to-b from-[#b91c1c] to-[#7f1010] p-6 text-center text-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80"
              alt="Cold Drinks"
              className="h-44 w-full rounded-2xl object-cover shadow-md"
            />
            <div className="mt-4 space-y-2">
              <h2 className="text-2xl font-black">Cold Drinks</h2>
              <p className="text-xs text-red-100">
                Pair your meal with refreshing iced drinks, sodas, and citrus
                coolers.
              </p>
            </div>
            <button
              onClick={() => navigate('/menu')}
              className="mt-5 rounded-full bg-[#ffc700] px-6 py-2 text-xs font-extrabold text-[#5c160e] transition hover:bg-yellow-300"
            >
              View Drinks
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
