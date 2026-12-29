import { NavLink } from 'react-router';
import { ShoppingCart } from 'lucide-react';

export default function Navbar({ totalQty }) {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'rounded-full bg-[#b91c1c] px-4 py-1.5 text-white shadow-sm'
      : 'px-3 py-1.5 text-[#5c160e] hover:text-[#b91c1c]';

  return (
    <header className="sticky top-0 z-50 bg-[#ffc700] shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#b91c1c] font-black text-white shadow">
            Mokr
          </div>
          <span className="hidden text-lg font-black text-[#5c160e] sm:inline">
            Burger
          </span>
        </NavLink>

        <nav className="flex items-center gap-3 text-sm font-bold sm:gap-5">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/menu" className={linkClass}>
            Menu
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 transition ${
                isActive
                  ? 'bg-[#b91c1c] text-white shadow-sm'
                  : 'text-[#5c160e] hover:text-[#b91c1c]'
              }`
            }
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Cart</span>
            {totalQty > 0 && (
              <span className="ml-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#b91c1c] px-1.5 text-[10px] font-bold text-white ring-2 ring-[#ffc700]">
                {totalQty}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
