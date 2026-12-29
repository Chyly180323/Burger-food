import { useState } from 'react';
import { Link } from 'react-router';

export default function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeItem,
  clearCart,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(null);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required.';
    }
    if (!/^\d{9,10}$/.test(phone.trim())) {
      newErrors.phone = 'Phone must be 9 to 10 digits.';
    }
    if (!pickupTime) {
      newErrors.pickupTime = 'Please choose a pickup time.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setOrderPlaced({ name: name.trim(), time: pickupTime });
    clearCart();
  };

  if (orderPlaced) {
    return (
      <section className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="rounded-3xl bg-green-50 p-10 ring-1 ring-green-200">
          <h2 className="text-2xl font-black text-green-800">
            Thank you, {orderPlaced.name}! Your order will be ready at{' '}
            {orderPlaced.time}.
          </h2>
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

  if (cart.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="rounded-3xl bg-white p-10 shadow-sm">
          <h2 className="text-2xl font-black text-neutral-900">
            Your cart is empty
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Add some tasty burgers, fries, or drinks from our menu!
          </p>
          <Link
            to="/menu"
            className="mt-6 inline-block rounded-full bg-[#ffc700] px-7 py-2.5 text-sm font-extrabold text-[#5c160e] hover:bg-yellow-400"
          >
            Go to Menu
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-3xl font-black text-neutral-900">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.img}
                alt={item.name}
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div>
                <h3 className="font-extrabold text-neutral-900">{item.name}</h3>
                <p className="text-xs text-neutral-500">
                  ${item.price.toFixed(2)} each · Subtotal: $
                  {(item.price * item.qty).toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => decreaseQty(item.id)}
                className="h-8 w-8 rounded-full bg-neutral-100 font-bold text-neutral-800 hover:bg-neutral-200"
              >
                −
              </button>
              <span className="min-w-[24px] text-center text-sm font-bold">
                {item.qty}
              </span>
              <button
                onClick={() => increaseQty(item.id)}
                className="h-8 w-8 rounded-full bg-neutral-100 font-bold text-neutral-800 hover:bg-neutral-200"
              >
                +
              </button>
              <button
                onClick={() => removeItem(item.id)}
                className="ml-2 rounded-full bg-red-100 px-3 py-1.5 text-xs font-bold text-[#b91c1c] hover:bg-red-200"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="my-6 text-right text-2xl font-black text-neutral-900">
        Total: ${totalPrice.toFixed(2)}
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8"
      >
        <h2 className="mb-5 text-xl font-black text-neutral-900">
          Order Details
        </h2>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-bold text-neutral-700"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#b91c1c] focus:ring-2 focus:ring-[#b91c1c]/20"
            />
            {errors.name && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1 block text-sm font-bold text-neutral-700"
            >
              Phone
            </label>
            <input
              id="phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 012345678"
              className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#b91c1c] focus:ring-2 focus:ring-[#b91c1c]/20"
            />
            {errors.phone && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="pickupTime"
              className="mb-1 block text-sm font-bold text-neutral-700"
            >
              Pickup time
            </label>
            <select
              id="pickupTime"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#b91c1c] focus:ring-2 focus:ring-[#b91c1c]/20"
            >
              <option value="">-- Select time --</option>
              <option value="11:30">11:30</option>
              <option value="12:00">12:00</option>
              <option value="12:30">12:30</option>
            </select>
            {errors.pickupTime && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.pickupTime}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-[#b91c1c] py-3 text-sm font-extrabold text-white transition hover:bg-[#881313] sm:w-auto sm:px-8"
          >
            Place Order
          </button>
        </div>
      </form>
    </section>
  );
}
