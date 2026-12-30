import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ChevronDown, LayoutGrid, List, Search } from "lucide-react";
import BookCard from "../components/BookCard";
import BookGridSkeleton from "../components/BookGridSkeleton";
import FilterSidebar from "../components/FilterSidebar";
import Pagination from "../components/Pagination";
import { priceRanges, sortOptions } from "../data/shopFilters";
import { useDebounce } from "../hooks/useDebounce";
import type { Book } from "../types/book";
import { getBooks } from "../services/api/books";
import { getCategories } from "../services/api/categories";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";

const PAGE_SIZE = 12;

export default function Shop() {
  usePageTitle("Shop");
  const { isAuthenticated, login } = useAuth();
  const { addToCart } = useCart();
  const [notice, setNotice] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const sort = searchParams.get("sort") ?? "newest";
  const view = searchParams.get("view") ?? "grid";
  const page = Number(searchParams.get("page")) || 1;
  const categoryId = Number(searchParams.get("category")) || null;
  const priceId = searchParams.get("price");
  const sortOption = sortOptions.find((o) => o.id === sort) ?? sortOptions[0];
  const priceRange = priceRanges.find((r) => r.id === priceId);

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page" && key !== "view") next.delete("page"); // Return to page one after changing filters
    setSearchParams(next, { replace: true });
  }

  // Debounced search input to avoid excessive API calls (after 4 seconds of inactivity)
  const [searchText, setSearchText] = useState(q);
  const debouncedSearch = useDebounce(searchText, 400);

  useEffect(() => {
    if (debouncedSearch !== q) setParam("q", debouncedSearch);
  }, [debouncedSearch]);

  function clearFilters() {
    setSearchText("");
    const next = new URLSearchParams(searchParams);
    ["q", "category", "price", "page"].forEach((key) => next.delete(key));
    setSearchParams(next, { replace: true });
  }

  const booksQuery = useQuery({
    queryKey: ["books", { q, categoryId, priceId, sort, page }],
    queryFn: () =>
      getBooks({
        pageNumber: page,
        pageSize: PAGE_SIZE,
        searchTerm: q || undefined,
        categoryId: categoryId ?? undefined,
        minPrice: priceRange?.min,
        maxPrice: priceRange?.max,
        sortBy: sortOption.sortBy,
        sortOrder: sortOption.sortOrder,
      }),
    placeholderData: keepPreviousData,
  });

  const categoriesQuery = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: 5 * 60 * 1000,
  });

  async function handleAddToCart(book: Book) {
    if (!isAuthenticated) {
      login(); // adding to a server cart needs an account
      return;
    }
    try {
      await addToCart(book.id);
      setNotice(`"${book.title}" was added to your cart`);
    } catch {
      setNotice("Couldn't add it to your cart. Please try again.");
    }
    setTimeout(() => setNotice(""), 2500);
  }

  const data = booksQuery.data;
  const books = data?.items ?? [];
  const start = data ? (data.pageNumber - 1) * data.pageSize + 1 : 0;

  const gridClasses =
    view === "grid" ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-4" : "space-y-6";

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
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by title..."
              className="w-48 bg-transparent text-sm text-ink outline-none placeholder:text-ink/50"
            />
          </div>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setParam("sort", e.target.value)}
              className="rounded-lg border border-gold/30 bg-card px-4 py-2.5 text-sm text-ink outline-none appearance-none cursor-pointer"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  Sort by: {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink/60"
            />
          </div>

          <button
            onClick={() => setParam("view", "grid")}
            aria-label="Grid view"
            className={`rounded-lg border p-2.5 cursor-pointer ${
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
            className={`rounded-lg border p-2.5 cursor-pointer ${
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
        <div>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg border border-gold/30 bg-card py-2.5 font-medium text-ink lg:hidden"
          >
            {filtersOpen ? "Hide filters" : "Show filters"}
          </button>

          <div className={filtersOpen ? "block" : "hidden lg:block"}>
            <FilterSidebar
              categories={categoriesQuery.data?.items ?? []}
              categoriesError={categoriesQuery.isError}
              selectedCategoryId={categoryId}
              onSelectCategory={(id) =>
                setParam("category", id ? String(id) : "")
              }
              selectedPriceId={priceId}
              onSelectPrice={(id) => setParam("price", id ?? "")}
              onClear={clearFilters}
            />
          </div>
        </div>

        <section>
          {booksQuery.isLoading && (
            <BookGridSkeleton
              count={PAGE_SIZE}
              compact={view === "list"}
              className={gridClasses}
            />
          )}

          {booksQuery.error && (
            <p className="text-red-600">
              Couldn't load books. Is the API running?
            </p>
          )}

          {data && (
            <>
              <p className="mb-5 font-serif text-lg font-medium text-ink">
                {data.totalCount === 0
                  ? "Showing 0 books"
                  : `Showing ${start}–${start + books.length - 1} of ${data.totalCount} books`}
              </p>

              {books.length === 0 ? (
                <div className="rounded-2xl border border-gold/20 bg-card p-10 text-center">
                  <p className="font-serif text-xl text-ink">
                    No books match your search.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="mt-3 font-medium text-gold hover:opacity-80 cursor-pointer"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div
                  className={`${gridClasses} transition-opacity ${booksQuery.isFetching ? "opacity-60" : ""}`}
                >
                  {books.map((book) => (
                    <BookCard
                      key={book.id}
                      book={book}
                      compact={view === "list"}
                      onAddToCart={() => handleAddToCart(book)}
                      onViewDetails={() =>
                        console.log("View details for:", book.title)
                      }
                    />
                  ))}
                </div>
              )}

              <Pagination
                page={data.pageNumber}
                totalPages={data.totalPages}
                onChange={(p) => setParam("page", String(p))}
              />
            </>
          )}
        </section>
      </div>
      {notice && (
        <div className="fixed bottom-6 right-6 z-50 rounded-lg bg-gold dark:bg-navy px-5 py-3 text-sm text-white shadow-lg">
          {notice}
        </div>
      )}
    </div>
  );
}
