import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { cancelOrder, getOrders, startCheckout } from "../services/api/orders";
import { getErrorMessage } from "../services/api/errors";
import { usePageTitle } from "../hooks/usePageTitle";
import type { Order } from "../types/order";

const money = (n: number) => `$${n.toFixed(2)}`;

const isPaid = (order: Order) => order.paymentStatus.toLowerCase() === "paid";
const isCancelled = (order: Order) =>
  order.orderStatus.toLowerCase() === "cancelled";

function Badge({
  text,
  tone,
}: {
  text: string;
  tone: "green" | "gold" | "red" | "gray";
}) {
  const colors = {
    green: "bg-green-600/15 text-green-700 dark:text-green-400",
    gold: "bg-gold/15 text-gold",
    red: "bg-red-600/15 text-red-600",
    gray: "bg-ink/10 text-ink/70",
  };
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[tone]}`}
    >
      {text}
    </span>
  );
}

export default function Orders() {
  usePageTitle("My Orders");
  const queryClient = useQueryClient();
  const [busyId, setBusyId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const ordersQuery = useQuery({ queryKey: ["orders"], queryFn: getOrders });

  const orders = [...(ordersQuery.data ?? [])].sort(
    (a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime(),
  );

  async function payNow(orderId: number) {
    setBusyId(orderId);
    setMessage("");
    try {
      const session = await startCheckout(orderId);
      window.location.href = session.url;
    } catch (error) {
      setMessage(getErrorMessage(error));
      setBusyId(null);
    }
  }

  async function cancel(orderId: number) {
    setBusyId(orderId);
    setMessage("");
    try {
      await cancelOrder(orderId);
      await queryClient.invalidateQueries({ queryKey: ["orders"] });
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
    setBusyId(null);
  }

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2500);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="text-center">
        <h1 className="font-serif text-5xl font-bold text-ink">My Orders</h1>
        <p className="mt-2 font-serif text-lg text-ink/70">
          Track and manage your purchases
        </p>
      </div>

      {ordersQuery.isLoading && (
        <p className="mt-10 text-center text-ink/70">Loading your orders...</p>
      )}

      {ordersQuery.error && (
        <p className="mt-10 text-center text-red-600">
          Couldn't load your orders.
        </p>
      )}

      {ordersQuery.data && orders.length === 0 && (
        <div className="mx-auto mt-10 max-w-md rounded-2xl border border-gold/20 bg-card p-10 text-center shadow-sm">
          <p className="font-serif text-2xl text-ink">No orders yet</p>
          <Link
            to="/shop"
            className="mt-4 inline-block font-medium text-gold hover:opacity-80"
          >
            Browse the shop
          </Link>
        </div>
      )}

      <div className="mt-10 space-y-6">
        {orders.map((order) => {
          const paid = isPaid(order);
          const cancelled = isCancelled(order);
          const canPay = !paid && !cancelled;

          return (
            <article
              key={order.id}
              className="rounded-2xl border border-gold/20 bg-card p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl font-bold text-ink">
                    Order #{order.id}
                  </h2>
                  <p className="text-sm text-ink/60">
                    {new Date(order.orderDate).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Badge
                    text={order.orderStatus}
                    tone={cancelled ? "red" : "gray"}
                  />
                  <Badge
                    text={order.paymentStatus}
                    tone={paid ? "green" : "gold"}
                  />
                </div>
              </div>

              <ul className="mt-4 space-y-1 text-ink/80">
                {order.items.map((item) => (
                  <li key={item.bookId} className="flex justify-between gap-4">
                    <span>
                      {item.bookTitle}{" "}
                      <span className="text-ink/50">× {item.quantity}</span>
                    </span>
                    <span>{money(item.totalPrice)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between border-t border-gold/20 pt-4">
                <span className="font-serif text-lg font-bold text-ink">
                  Total {money(order.orderTotal)}
                </span>

                {canPay && (
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => cancel(order.id)}
                      disabled={busyId === order.id}
                      className="text-sm text-ink/60 hover:text-red-600 disabled:opacity-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => payNow(order.id)}
                      disabled={busyId === order.id}
                      className="rounded-full bg-gold px-6 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
                    >
                      {busyId === order.id ? "Please wait..." : "Pay now"}
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {message && (
        <div className="fixed bottom-6 right-6 z-50 rounded-lg bg-gold dark:bg-navy px-5 py-3 text-sm text-white shadow-lg">
          {message}
        </div>
      )}
    </div>
  );
}
