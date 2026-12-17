import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import type { Book } from "../types/book";

interface Props {
  book: Book;
  onAddToCart?: (book: Book) => void;
  onViewDetails?: (book: Book) => void;
}

export default function BookCard({ book, onAddToCart, onViewDetails }: Props) {
  const [imageFailed, setImageFailed] = useState(false); // State to track if the image failed to load

  return (
    <article className="flex flex-col rounded-2xl border border-gold/20 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {/* Cover */}
      <div className="mx-auto aspect-2/3 w-36 overflow-hidden rounded-md shadow-md">
        {imageFailed ? (
          <div className="flex h-full items-center justify-center bg-navy p-3 text-center font-serif text-sm text-white">
            {book.title}
          </div>
        ) : (
          <img
            src={book.coverImageUrl}
            alt={book.title}
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Info */}
      <h3 className="mt-4 h-7 line-clamp-1 font-serif text-lg font-semibold leading-snug text-navy">
        {book.title}
      </h3>
      <p className="text-sm text-navy/70">{book.authorName}</p>

      <p className=" font-serif text-lg font-bold text-navy">
        ${book.price.toFixed(2)}
      </p>

      {/* Only shows if a page passes onViewDetails (conditional rendering) */}
      {onViewDetails && (
        <button
          onClick={() => onViewDetails?.(book)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-navy py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          View Details
        </button>
      )}

      {/* Only shows if a page passes onAddToCart (conditional rendering) */}
      {onAddToCart && (
        <button
          onClick={() => onAddToCart(book)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-navy py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to cart
        </button>
      )}
    </article>
  );
}
