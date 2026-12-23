import { useQuery } from "@tanstack/react-query";
import { getBooks } from "../services/api/books";
import BookCard from "./BookCard";
import BookGridSkeleton from "./BookGridSkeleton";
import SectionHeader from "./SectionHeader";

const gridClasses = "mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4";

export default function RecommendedSection() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["books", "recommended"],
    queryFn: () => getBooks({ pageSize: 4 }),
  });

  return (
    <section id="recommended" className="scroll-mt-20 bg-page pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          title="Recommended for you"
          subtitle="Handpicked reads worth exploring."
          linkTo="/shop"
        />

        {isLoading && (
          <BookGridSkeleton count={4} compact className={gridClasses} />
        )}
        {error && <p className="mt-8 text-red-600">Error: {error.message}</p>}

        {data && (
          <div className={gridClasses}>
            {data.items.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onViewDetails={() =>
                  console.log("View details for:", book.title)
                }
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
