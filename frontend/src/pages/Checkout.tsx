import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import { createOrder, startCheckout } from "../services/api/orders";
import { getErrorMessage } from "../services/api/errors";
import { useCart } from "../context/CartContext";
import type { ShippingDetails } from "../types/order";
import { usePageTitle } from "../hooks/usePageTitle";

const money = (n: number) => `$${n.toFixed(2)}`;

const emptyForm: ShippingDetails = {
  recipientName: "",
  phoneNumber: "",
  streetAddress: "",
  city: "",
  state: "",
  postalCode: "",
};

const fields: {
  name: keyof ShippingDetails;
  label: string;
  type?: string;
  max: number;
  span?: boolean;
}[] = [
  { name: "recipientName", label: "Full name", max: 100, span: true },
  {
    name: "phoneNumber",
    label: "Phone number",
    type: "tel",
    max: 30,
    span: true,
  },
  { name: "streetAddress", label: "Street address", max: 200, span: true },
  { name: "city", label: "City", max: 100 },
  { name: "state", label: "State", max: 100 },
  { name: "postalCode", label: "Postal code", max: 20 },
];

export default function Checkout() {
  usePageTitle("Checkout");
  const navigate = useNavigate();
  const { items, subtotal, isLoading } = useCart();
  const [form, setForm] = useState<ShippingDetails>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ShippingDetails, string>>
  >({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const next: Partial<Record<keyof ShippingDetails, string>> = {};
    fields.forEach(({ name, label }) => {
      if (!form[name].trim()) next[name] = `${label} is required`;
    });
    if (
      form.phoneNumber &&
      !/^[+\d][\d\s\-()]{5,}$/.test(form.phoneNumber.trim())
    ) {
      next.phoneNumber = "Enter a valid phone number";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    let orderId: number | null = null;

    try {
      const order = await createOrder(form);
      orderId = order.id;
      const session = await startCheckout(order.id);
      window.location.href = session.url; // leave our site for Stripe
    } catch (error) {
      if (orderId !== null) {
        // The order exists but Stripe didn't start: the cancel page offers "try again"
        navigate(`/order/${orderId}/cancel`);
        return;
      }
      setServerError(getErrorMessage(error));
      setSubmitting(false);
    }
  }

  // Nothing to buy: back to the cart
  if (!isLoading && items.length === 0) return <Navigate to="/cart" replace />;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="text-center">
        <h1 className="font-serif text-5xl font-bold text-ink">Checkout</h1>
        <p className="mt-2 font-serif text-lg text-ink/70">
          Where should we send your books?
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Shipping form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-gold/20 bg-card p-6 shadow-sm"
        >
          <h2 className="font-serif text-2xl font-bold text-ink">
            Shipping details
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {fields.map(({ name, label, type, max, span }) => (
              <div key={name} className={span ? "sm:col-span-2" : ""}>
                <label
                  htmlFor={name}
                  className="mb-1 block text-sm font-medium text-ink"
                >
                  {label}
                </label>
                <input
                  id={name}
                  name={name}
                  type={type ?? "text"}
                  value={form[name]}
                  onChange={handleChange}
                  maxLength={max}
                  className={`w-full rounded-lg border bg-transparent px-4 py-2.5 text-ink outline-none focus:border-gold ${
                    errors[name] ? "border-red-500" : "border-gold/30"
                  }`}
                />
                {errors[name] && (
                  <p className="mt-1 text-sm text-red-600">{errors[name]}</p>
                )}
              </div>
            ))}
          </div>

          {serverError && (
            <p className="mt-4 text-sm text-red-600">{serverError}</p>
          )}

          <div className="mt-6 flex items-center justify-between">
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 text-ink hover:text-gold"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to cart
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-8 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              <Lock className="h-5 w-5" />
              {submitting ? "Redirecting to payment..." : "Continue to payment"}
            </button>
          </div>
        </form>

        {/* Summary */}
        <aside className="h-fit rounded-2xl border border-gold/20 bg-card p-6 shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-ink">Your order</h2>

          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li
                key={item.bookId}
                className="flex justify-between gap-4 text-sm text-ink/80"
              >
                <span>
                  {item.bookTitle}{" "}
                  <span className="text-ink/50">× {item.quantity}</span>
                </span>
                <span className="shrink-0">
                  {money(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex justify-between border-t border-gold/20 pt-4 font-serif text-xl font-bold text-ink">
            <span>Total</span>
            <span>{money(subtotal)}</span>
          </div>
          <p className="mt-3 text-xs text-ink/60">
            You'll pay securely on Stripe's page.
          </p>
        </aside>
      </div>
    </div>
  );
}
