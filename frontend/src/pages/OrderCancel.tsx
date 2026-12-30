import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { cancelOrder, getOrder, startCheckout } from "../services/api/orders";
import { getErrorMessage } from "../services/api/errors";
import { usePageTitle } from "../hooks/usePageTitle";

export default function OrderCancel() {
  usePageTitle("Order Cancelled");
  const { id } = useParams();
  const orderId = Number(id);
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [cancelled, setCancelled] = useState(false);

  const orderQuery = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrder(orderId),
  });

  async function tryAgain() {
    setBusy(true);
    setMessage("");
    try {
      const session = await startCheckout(orderId);
      window.location.href = session.url;
    } catch (error) {
      setMessage(getErrorMessage(error));
      setBusy(false);
    }
  }

  async function cancelThisOrder() {
    setBusy(true);
    setMessage("");
    try {
      await cancelOrder(orderId);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      setCancelled(true);
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
    setBusy(false);
  }

  const order = orderQuery.data;
  const alreadyPaid = order?.paymentStatus.toLowerCase() === "paid";

  if (!orderQuery.isLoading && alreadyPaid) {
    return <Navigate to={`/order/${orderId}/success`} replace />;
  }

  return (
    <div className="mx-auto max-w-lg px-6 py-16 text-center">
      <h1 className="font-serif text-4xl font-bold text-ink">
        {cancelled ? "Order cancelled" : "Payment not completed"}
      </h1>

      {cancelled ? (
        <p className="mt-3 text-ink/70">
          Your order was cancelled and you haven't been charged.
        </p>
      ) : (
        <p className="mt-3 text-ink/70">
          You left the payment page, so nothing was charged. Your order #
          {orderId} is saved, and you can pay now or cancel it.
        </p>
      )}

      {message && <p className="mt-4 text-sm text-red-600">{message}</p>}

      <div className="mt-8 flex flex-col items-center gap-3">
        {!cancelled && !alreadyPaid && (
          <>
            <button
              onClick={tryAgain}
              disabled={busy || orderQuery.isLoading}
              className="rounded-full bg-gold px-8 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              {busy ? "Please wait..." : "Try payment again"}
            </button>
            <button
              onClick={cancelThisOrder}
              disabled={busy}
              className="text-sm text-ink/60 hover:text-red-600 disabled:opacity-60 cursor-pointer"
            >
              Cancel this order
            </button>
          </>
        )}
        <Link
          to={cancelled ? "/shop" : "/cart"}
          className="font-medium text-gold hover:opacity-80"
        >
          {cancelled ? "Back to the shop" : "Back to my cart"}
        </Link>
      </div>
    </div>
  );
}
