import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-187.5 h-[90vh] max-h-250 items-center justify-center overflow-hidden bg-cover bg-position-[18%_center] sm:bg-position-[30%_center] md:bg-position-[40%_center] lg:bg-position-[50%_center]"
      style={{ backgroundImage: "url('/images/hero.webp')" }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-cream/5 via-cream/5 to-transparent dark:from-navy/0 dark:via-navy/0" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-16 pb-20 sm:px-10 lg:px-12">
        <div className="max-w-2xl space-y-5 sm:space-y-6">
          {/* Eyebrow text */}
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="h-px w-8 shrink-0 bg-gold sm:w-12 lg:w-20 dark:bg-navy" />

            <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold sm:text-sm lg:text-lg dark:text-navy">
              Your Next Chapter Starts Here
            </span>

            <span className="h-px w-8 shrink-0 bg-gold sm:w-12 lg:w-20 dark:bg-navy" />
          </div>

          {/* Main heading */}
          <h1 className="font-serif text-5xl font-bold leading-[1.1] text-navy/90 drop-shadow-sm sm:text-6xl md:text-7xl lg:text-8xl dark:drop-shadow-none">
            Your One-Stop Bookstore
          </h1>

          {/* Description */}
          <p className="max-w-md font-serif text-lg leading-relaxed text-navy/80 sm:text-xl lg:text-2xl dark:navy/80">
            Discover stories, explore new worlds, and find your next favorite
            book.
          </p>

          {/* CTA */}
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-gold/40 transition-all duration-200 hover:-translate-y-1 hover:shadow-gold/70 sm:px-8 sm:py-3.5 sm:text-base dark:bg-navy dark:shadow-navy/50 dark:hover:shadow-navy/70"
          >
            Explore More
            <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </Link>
        </div>
      </div>

      {/* Scroll indicator - desktop only */}
      <a
        href="#recommended"
        aria-label="Scroll down"
        className="absolute bottom-20 left-1/2 z-10 hidden h-12 w-7 -translate-x-1/2 items-end justify-center rounded-full border-2 border-white pb-1 text-white transition-all duration-200 hover:-translate-y-1 hover:border-cream/70 hover:text-cream md:flex dark:hover:border-navy/70 dark:hover:text-navy"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>

      {/* Bottom wave */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute -bottom-px left-0 z-0 block h-12 w-full fill-page sm:h-16 md:h-24"
      >
        <path d="M0,45 C180,10 400,40 700,85 C950,120 1250,75 1440,35 L1440,120 L0,120 Z" />
      </svg>
    </section>
  );
}
