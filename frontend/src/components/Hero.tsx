import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="relative h-[90vh] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero.webp')" }}
    >
      <div className="absolute inset-0 bg-linear-to-r from-cream/30 via-cream/20 to-transparent dark:from-navy/0 dark:via-navy/0" />

      <div className="relative z-10 max-w-7xl mx-auto w-full pt-20 mb-5">
        <div className="max-w-2xl space-y-5">
          <div className="flex items-center gap-4">
            <span className="h-px w-20 bg-gold" />
            <span className="font-sans text-gold text-lg uppercase tracking-widest dark:text-navy">
              Your Next Chapter Starts Here
            </span>
            <span className="h-px w-20 bg-gold" />
          </div>

          <h1 className="font-serif text-8xl font-bold text-navy/90 drop-shadow-lg dark:text-navy">
            Your One-Stop Bookstore
          </h1>

          <p className="max-w-md font-serif text-2xl text-navy/80 dark:text-navy/90">
            Discover stories, explore new worlds, and find your next favorite
            book.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-white font-semibold shadow-lg shadow-gold/50 hover:shadow-gold/70 transition-all duration-200 hover:translate-y-[-2px] dark:bg-navy dark:hover:shadow-navy/70 dark:shadow-navy/50"
          >
            Explore More <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </div>

      <a
        href="#recommended"
        aria-label="Scroll down"
        className="absolute bottom-20 left-1/2 h-12 w-7 z-10 -translate-x-1/2 items-end justify-center rounded-full border-2 border-white pb-1 text-white transition-all duration-200 hover:text-cream hover:translate-y-[-2px] hover:border-cream/70 hidden md:flex dark:hover:text-navy dark:hover:border-navy/70"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>

      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute z-0 -bottom-px left-0 block h-16 w-full fill-page md:h-24"
      >
        <path d="M0,45 C180,10 400,40 700,85 C950,120 1250,75 1440,35 L1440,120 L0,120 Z" />
      </svg>
    </section>
  );
}
