import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import type { CartItem } from "../types/cart";
import assetUrl from "../services/asset-url";

const money = (num: number) => `$${num.toFixed(2)}`;

function QuantityStepper({
  item,
  disabled,
  onChange,
}: {
  item: CartItem;
  disabled: boolean;
  onChange: (quantity: number) => void;
}) {
  const button =
    "flex h-8 w-8 items-center justify-center rounded-full text-ink transition hover:bg-gold/30 disabled:opacity-40 cursor-pointer";

  return (
    <div className="inline-flex items-center rounded-full border border-gold/70 bg-card px-2 py-1 max-w-fit text-ink">
      <button
        onClick={() => onChange(item.quantity - 1)}
        disabled={disabled || item.quantity <= 1}
        aria-label="Decrease quantity"
        className={button}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-6 text-center font-medium text-ink">
        {item.quantity}
      </span>
      <button
        onClick={() => onChange(item.quantity + 1)}
        disabled={disabled || item.quantity >= 99}
        aria-label="Increase quantity"
        className={button}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function Cart() {
  const {
    items,
    subtotal,
    isLoading,
    isUpdating,
    updateQuantity,
    removeItem,
    clear,
  } = useCart();

  // Same grid for the header and every row, so the columns line up
  const columns = "md:grid-cols-[3fr_1fr_1.4fr_1fr_0.6fr]";

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Header */}
      <div className="text-center">
        <h1 className="font-serif text-5xl font-bold text-ink">
          Your Shopping Cart
        </h1>
        <p className="mt-2 font-serif text-lg text-ink/70">
          Review your items before checkout
        </p>
      </div>

      {isLoading ? (
        <p className="mt-10 text-center text-ink/70">Loading your cart...</p>
      ) : items.length === 0 ? (
        /* Empty state */
        <div className="mx-auto mt-10 max-w-md rounded-2xl border border-gold/20 bg-card p-10 text-center shadow-sm">
          <p className="font-serif text-2xl text-ink">Your cart is empty</p>
          <p className="mt-2 text-ink/70">Find something good to read.</p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Browse the Shop
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
          {/* Items */}
          <div>
            <div className="overflow-hidden rounded-2xl border border-gold/20 bg-card shadow-sm">
              {/* Column titles (desktop only) */}
              <div
                className={`hidden gap-4 border-b border-gold/20 px-6 py-4 font-serif font-semibold text-ink md:grid ${columns}`}
              >
                <span>Book</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Total</span>
                <span>Remove</span>
              </div>

              {items.map((item) => {
                const cover = assetUrl(item.coverImageUrl);

                return (
                  <div
                    key={item.bookId}
                    className={`grid grid-cols-2 items-center gap-4 border-b border-gold/20 px-6 py-5 last:border-b-0 ${columns}`}
                  >
                    {/* Book */}
                    <div className="col-span-2 flex items-center gap-4 md:col-span-1">
                      <div className="aspect-2/3 w-16 shrink-0 overflow-hidden rounded-md shadow-md">
                        {cover ? (
                          <img
                            src={cover}
                            alt={item.bookTitle}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center bg-navy p-1 text-center font-serif text-[10px] text-white">
                            {item.bookTitle}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-semibold leading-snug text-ink">
                          {item.bookTitle}
                        </h3>
                        <p className="text-sm text-ink/70">{item.authorName}</p>
                      </div>
                    </div>

                    <p className="font-serif text-lg font-bold text-ink">
                      {money(item.unitPrice)}
                    </p>

                    <QuantityStepper
                      item={item}
                      disabled={isUpdating}
                      onChange={(quantity) => {
                        updateQuantity(item.bookId, quantity);
                      }}
                    />

                    <p className="font-serif text-lg font-bold text-ink">
                      {money(item.unitPrice * item.quantity)}
                    </p>

                    <button
                      onClick={() => removeItem(item.bookId)}
                      disabled={isUpdating}
                      aria-label={`Remove ${item.bookTitle}`}
                      className="justify-self-center text-ink/60 transition hover:text-red-600 disabled:opacity-40 cursor-pointer"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 font-medium text-ink hover:text-gold transition duration-200 cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" />
                Continue Shopping
              </Link>
              <button
                onClick={clear}
                disabled={isUpdating}
                className="text-sm text-ink/60 hover:text-red-600 cursor-pointer"
              >
                Clear cart
              </button>
            </div>
          </div>

          {/* Order summary */}
          <aside className="h-fit rounded-2xl border border-gold/20 bg-card p-6 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-ink">
              Order Summary
            </h2>

            <div className="mt-5 space-y-2 text-ink/80">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-gold/20 pt-4">
              <span className="font-serif text-2xl font-bold text-ink">
                Total
              </span>
              <span className="font-serif text-2xl font-bold text-ink">
                {money(subtotal)}
              </span>
            </div>

            {/* Stripe checkout is wired up in the next step */}
            <button
              disabled={isUpdating}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gold py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              <CreditCard className="h-5 w-5" />
              Proceed to Checkout
              <ArrowRight className="h-5 w-5" />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
