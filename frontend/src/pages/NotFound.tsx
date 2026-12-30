import { Link } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");

  return (
    <div className="mx-auto max-w-lg px-6 py-20 text-center">
      <p className="font-serif text-7xl font-bold text-gold">404</p>
      <h1 className="mt-4 font-serif text-3xl font-bold text-ink">
        This page isn't on our shelves
      </h1>
      <p className="mt-2 text-ink/70">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-gold px-8 py-3 font-semibold text-white transition hover:opacity-90"
      >
        Back to home
      </Link>
    </div>
  );
}
