import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle, Loader2 } from "lucide-react";
import { getOrder } from "../services/api/orders";
import { usePageTitle } from "../hooks/usePageTitle";

const money = (n: number) => `$${n.toFixed(2)}`;

export default function OrderSuccess() {
  usePageTitle("Order Success");
  const { id } = useParams();
  const orderId = Number(id);
  const queryClient = useQueryClient();

  // The cart was emptied by the order, so refresh it
  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ["cart"] });
  }, [queryClient]);

  const orderQuery = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrder(orderId),
    // Stripe tells the API about the payment a moment later (webhook).
    // Check again every 2 seconds until it says paid, up to about 30 seconds.
    refetchInterval: (query) => {
      const order = query.state.data;
      const paid = order?.paymentStatus.toLowerCase() === "paid";
      return paid || query.state.dataUpdateCount >= 15 ? false : 2000;
    },
  });

  const order = orderQuery.data;
  const paid = order?.paymentStatus.toLowerCase() === "paid";

  if (orderQuery.isLoading) {
    return (
      <p className="p-10 text-center text-ink/70">Loading your order...</p>
    );
  }

  if (orderQuery.error || !order) {
    return (
      <div className="mx-auto max-w-lg px-6 py-16 text-center">
        <p className="font-serif text-2xl text-ink">
          We couldn't load this order.
        </p>
        <Link to="/shop" className="mt-4 inline-block font-medium text-gold">
          Back to the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="text-center">
        {paid ? (
          <CheckCircle className="mx-auto h-16 w-16 text-green-600" />
        ) : (
          <Loader2 className="mx-auto h-16 w-16 animate-spin text-gold" />
        )}
        <h1 className="mt-4 font-serif text-4xl font-bold text-ink">
          {paid ? "Thank you for your order!" : "Confirming your payment..."}
        </h1>
        <p className="mt-2 text-ink/70">
          {paid
            ? `Order #${order.id} is confirmed.`
            : "This usually takes a few seconds. You can safely close this page, your order is saved."}
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-gold/20 bg-card p-6 shadow-sm">
        <h2 className="font-serif text-xl font-bold text-ink">
          Order #{order.id}
        </h2>

        <ul className="mt-4 space-y-2">
          {order.items.map((item) => (
            <li
              key={item.bookId}
              className="flex justify-between gap-4 text-ink/80"
            >
              <span>
                {item.bookTitle}{" "}
                <span className="text-ink/50">× {item.quantity}</span>
              </span>
              <span>{money(item.totalPrice)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex justify-between border-t border-gold/20 pt-4 font-serif text-xl font-bold text-ink">
          <span>Total</span>
          <span>{money(order.orderTotal)}</span>
        </div>

        <p className="mt-5 text-sm text-ink/70">
          Shipping to {order.recipientName}, {order.streetAddress}, {order.city}
          , {order.state} {order.postalCode}
        </p>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/shop"
          className="inline-block rounded-full bg-gold px-8 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Keep shopping
        </Link>
      </div>
    </div>
  );
}
