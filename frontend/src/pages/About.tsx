import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Eye,
  Headset,
  ShieldCheck,
  Target,
  Truck,
} from "lucide-react";
import { usePageTitle } from "../hooks/usePageTitle";

const features = [
  {
    icon: BookOpen,
    title: "Curated Collection",
    text: "Handpicked books for every reader.",
  },
  {
    icon: Truck,
    title: "Fast Reliable Delivery",
    text: "Get your books on time.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    text: "Shop with confidence.",
  },
  { icon: Headset, title: "24/7 Support", text: "We're here to help anytime." },
];

const stats = [
  { value: "350+", label: "Books" },
  { value: "10k+", label: "Happy readers" },
  { value: "4.8", label: "Average rating" },
];

export default function About() {
  usePageTitle("About");
  return (
    <div className="bg-page">
      {/* Intro */}
      <section className="mx-auto max-w-3xl px-6 pb-16 pt-16 text-center">
        <div className="flex items-center justify-center gap-3 text-sm font-medium uppercase tracking-wide text-gold">
          <span className="h-px w-8 bg-gold" />
          About BookHaven
          <span className="h-px w-8 bg-gold" />
        </div>

        <h1 className="mt-4 font-serif text-5xl font-bold leading-tight text-ink md:text-6xl">
          More Than a Bookstore
        </h1>

        <p className="mx-auto mt-5 max-w-xl font-serif text-xl text-ink/80">
          BookHaven is your cozy corner in the digital world, where stories
          live, ideas grow, and knowledge never ends.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-white font-semibold shadow-lg shadow-gold/50 hover:shadow-gold/70 transition-all duration-200 hover:translate-y-[-2px] dark:bg-navy dark:hover:shadow-navy/70 dark:shadow-navy/50"
        >
          Explore Our Collection
          <ArrowRight className="h-5 w-5" />
        </Link>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-4xl px-6">
        <div className="grid grid-cols-3 divide-x divide-gold/30 rounded-2xl border border-gold/20 bg-card py-8 shadow-sm">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-3xl font-bold text-gold md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-ink/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-gold/20 bg-card p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/10">
                <Icon className="h-7 w-7 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold text-ink">
                {title}
              </h3>
              <p className="mt-1 text-sm text-ink/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-16 md:grid-cols-2">
        <div className="rounded-2xl border border-gold/20 bg-card p-8 shadow-sm">
          <Target className="h-10 w-10 text-gold" strokeWidth={1.5} />
          <p className="mt-4 text-sm font-medium uppercase tracking-wide text-gold">
            Our Mission
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-ink">
            Inspire a Love for Reading
          </h2>
          <p className="mt-3 font-serif text-lg text-ink/80">
            We believe that books have the power to educate, entertain, and
            transform lives. Our mission is to make great books accessible to
            everyone, everywhere.
          </p>
        </div>

        <div className="rounded-2xl border border-gold/20 bg-card p-8 shadow-sm">
          <Eye className="h-10 w-10 text-gold" strokeWidth={1.5} />
          <p className="mt-4 text-sm font-medium uppercase tracking-wide text-gold">
            Our Vision
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-ink">
            A World of Readers
          </h2>
          <p className="mt-3 font-serif text-lg text-ink/80">
            We envision a world where reading is a daily habit, where curiosity
            never stops, and where every reader finds their next favorite book
            with BookHaven.
          </p>
        </div>
      </section>
    </div>
  );
}
