import { useState } from "react";
import { BookOpen, ShoppingCart } from "lucide-react";
import type { Book } from "../types/book";
import assetUrl from "../services/asset-url";

interface Props {
  book: Book;
  onAddToCart?: () => void;
  onViewDetails?: () => void;
  compact?: boolean;
}

export default function BookCard({
  book,
  onAddToCart,
  onViewDetails,
  compact = false,
}: Props) {
  const [imageFailed, setImageFailed] = useState(false);
  const coverSrc = assetUrl(book.coverImageUrl);

  return (
    <article
      className={`rounded-2xl border border-gold/20 bg-card p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
        compact ? "flex items-start gap-4" : "flex flex-col"
      }`}
    >
      <div
        className={`aspect-2/3 shrink-0 overflow-hidden rounded-md shadow-md ${
          compact ? "w-20" : "mx-auto w-36"
        }`}
      >
        {imageFailed || !coverSrc ? (
          <div className="flex h-full items-center justify-center bg-navy p-2 text-center font-serif text-xs text-white">
            {book.title}
          </div>
        ) : (
          <img
            src={coverSrc}
            alt={book.title}
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className={compact ? "min-w-0 flex-1" : "w-full"}>
        <h3
          className={`line-clamp-1 font-serif font-semibold leading-snug text-ink ${
            compact ? "text-base" : "mt-4 h-7 text-lg"
          }`}
        >
          {book.title}
        </h3>
        <p className="text-sm text-ink/70">{book.authorName}</p>
        <p className="font-serif text-lg font-bold text-ink">
          ${book.price.toFixed(2)}
        </p>

        {(onViewDetails || onAddToCart) && (
          <div
            className={`mt-3 flex gap-2 ${compact ? "flex-row" : "flex-col"}`}
          >
            {onViewDetails && (
              <button
                onClick={() => onViewDetails()}
                className={`flex items-center justify-center gap-2 rounded-md bg-navy py-2 text-sm font-medium text-white transition hover:opacity-90 cursor-pointer ${
                  compact ? "px-5" : "w-full"
                }`}
              >
                <BookOpen className="h-4 w-4" />
                View details
              </button>
            )}
            {onAddToCart && (
              <button
                onClick={() => onAddToCart()}
                className={`flex items-center justify-center gap-2 rounded-md bg-gold py-2 text-sm font-medium text-white transition hover:opacity-90 cursor-pointer ${
                  compact ? "px-5" : "w-full"
                }`}
              >
                <ShoppingCart className="h-4 w-4" />
                Add to cart
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
