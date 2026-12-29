import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="rounded-3xl bg-white p-10 shadow-sm">
        <h1 className="text-4xl font-black text-[#b91c1c]">404</h1>
        <h2 className="mt-2 text-2xl font-extrabold text-neutral-900">
          Page Not Found
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          The page you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-[#ffc700] px-7 py-2.5 text-sm font-extrabold text-[#5c160e] hover:bg-yellow-400"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
