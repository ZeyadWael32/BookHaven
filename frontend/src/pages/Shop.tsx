import { useSearchParams } from "react-router-dom";
import { mockBooks } from "../data/mockBooks";
import type { FilterKey } from "../components/FilterSidebar";
import { priceRanges, sortOptions } from "../data/shopFilters";
import type { Book } from "../types/book";
import { LayoutGrid, List, Search } from "lucide-react";
import Pagination from "../components/Pagination";
import BookCard from "../components/BookCard";
import FilterSidebar from "../components/FilterSidebar";

const PAGE_SIZE = 12;

const categoryCounts: Record<string, number> = {};

// Count the number of books in each category from the mockBooks data
mockBooks.forEach((book) => {
  categoryCounts[book.categoryName] =
    (categoryCounts[book.categoryName] ?? 0) + 1;
});

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams(); // Get the current search parameters from the URL

  const q = searchParams.get("q") ?? ""; // search term query
  const sort = searchParams.get("sort") ?? "newest";
  const view = searchParams.get("view") ?? "grid";
  const page = Number(searchParams.get("page")) ?? 1;
  const selected: Record<FilterKey, string[]> = {
    category: searchParams.getAll("category"),
    price: searchParams.getAll("price"),
  };

  function setParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    if (key !== "page") params.delete("page"); // Reset page to 1 when changing filters
    setSearchParams(params, { replace: true });
  }

  function toggleFilter(key: FilterKey, value: string) {
    const params = new URLSearchParams(searchParams);
    const current = params.getAll(key);
    if (current.includes(value)) {
      params.delete(key);
      const updated = current.filter((v) => v !== value);
      updated.forEach((value) => params.append(key, value));
    } else {
      params.append(key, value);
    }
    params.delete("page");
    setSearchParams(params, { replace: true });
  }

  function clearFilters() {
    const params = new URLSearchParams(searchParams);
    ["q", "category", "price", "page"].forEach((key) => params.delete(key));
    setSearchParams(params, { replace: true });
  }

  const filtered = mockBooks.filter((book) => {
    const searchTerm = q.toLowerCase();
    const matchesSearchTerm =
      searchTerm === "" ||
      book.title.toLowerCase().includes(searchTerm) ||
      book.authorName.toLowerCase().includes(searchTerm);
    const matchesCategory =
      selected.category.length === 0 ||
      selected.category.includes(book.categoryName);
    const matchesPrice =
      selected.price.length === 0 ||
      priceRanges.some(
        (range) =>
          selected.price.includes(range.id) &&
          book.price >= range.min &&
          book.price <= range.max,
      );

    return matchesSearchTerm && matchesCategory && matchesPrice;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case "category":
        return (
          a.categoryName.localeCompare(b.categoryName) ||
          a.title.localeCompare(b.title)
        );
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "title":
        return a.title.localeCompare(b.title);
      default:
        return b.publishedYear - a.publishedYear;
    }
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginated = sorted.slice(startIndex, startIndex + PAGE_SIZE);

  const handleAddToCart = (book: Book) =>
    console.log("Add to cart:", book.title); // temporary placeholder

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Header + toolbar */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3 text-sm font-medium uppercase tracking-wide text-gold">
            <span className="h-px w-8 bg-gold" />
            Our book collection
          </div>
          <h1 className="mt-2 font-serif text-5xl font-bold text-ink">
            Shop Our Books
          </h1>
          <p className="mt-2 font-serif text-lg text-ink/70">
            Find your next favorite read from our curated collection.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-gold/30 bg-card px-4 py-2.5">
            <Search className="h-4 w-4 text-ink/60" />
            <input
              type="text"
              value={q}
              onChange={(e) => setParam("q", e.target.value)}
              placeholder="Search for books..."
              className="w-48 bg-transparent text-sm text-ink outline-none placeholder:text-ink/50"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setParam("sort", e.target.value)}
            className="rounded-lg border border-gold/30 bg-card px-4 py-2.5 text-sm text-ink outline-none"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                Sort by: {option.label}
              </option>
            ))}
          </select>

          <button
            onClick={() => setParam("view", "grid")}
            aria-label="Grid view"
            className={`rounded-lg border p-2.5 ${
              view === "grid"
                ? "border-gold bg-gold text-white"
                : "border-gold/30 bg-card text-ink"
            }`}
          >
            <LayoutGrid className="h-5 w-5" />
          </button>
          <button
            onClick={() => setParam("view", "list")}
            aria-label="List view"
            className={`rounded-lg border p-2.5 ${
              view === "list"
                ? "border-gold bg-gold text-white"
                : "border-gold/30 bg-card text-ink"
            }`}
          >
            <List className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Sidebar + results */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[260px_1fr]">
        <FilterSidebar
          categoryCounts={categoryCounts}
          selected={selected}
          onToggle={toggleFilter}
          onClear={clearFilters}
        />

        <section>
          <p className="mb-5 font-serif text-lg font-medium text-ink">
            {sorted.length === 0
              ? "Showing 0 books"
              : `Showing ${startIndex + 1}–${startIndex + paginated.length} of ${sorted.length} books`}
          </p>

          {paginated.length === 0 ? (
            <div className="rounded-2xl border border-gold/20 bg-card p-10 text-center">
              <p className="font-serif text-xl text-ink">
                No books match your search.
              </p>
              <button
                onClick={clearFilters}
                className="mt-3 font-medium text-gold hover:opacity-80"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div
              className={
                view === "grid"
                  ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
                  : "space-y-4"
              }
            >
              {paginated.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  compact={view === "list"}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}

          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onChange={(p) => setParam("page", String(p))}
          />
        </section>
      </div>
    </div>
  );
}
