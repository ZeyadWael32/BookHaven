import { mockBooks } from "../data/mockBooks";
import BookCard from "./BookCard";
import SectionHeader from "./SectionHeader";

export default function RecommendedSection() {
  return (
    <section id="recommended" className="scroll-mt-20 bg-cream pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          title="Recommended for you"
          subtitle="Handpicked reads worth exploring."
          linkTo="/shop"
        />

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mockBooks.slice(0, 4).map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={() => {}}
              onViewDetails={() => {}}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
