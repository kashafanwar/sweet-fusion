import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";

const OrderConfirmation = () => {
  const { lastOrder } = useCart();

  if (!lastOrder) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#FFF4E5] px-6 pt-24 text-center">
        <h1 className="text-3xl font-bold text-[#2B160F]">No Recent Order Found</h1>
        <p className="mt-2 text-sm text-[#5A3022]">
          Explore our bakery menu to place a fresh order.
        </p>
        <Link
          to="/shop"
          className="mt-6 rounded-full bg-[#2B160F] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5]"
        >
          Visit Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF4E5] pt-28 pb-20">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div className="rounded-3xl border border-[#EAD8C3] bg-white p-8 shadow-md sm:p-12">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2B160F] text-2xl font-bold text-[#B87945]">
              ✓
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.26em] text-[#B87945]">
              Order Confirmed
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#2B160F] sm:text-4xl">
              Thank You, {lastOrder.customer.fullName}
            </h1>
            <p className="mt-3 max-w-md text-sm text-[#5A3022]">
              Your Sweet Fusion order has been recorded for kitchen preparation with Cash on
              Delivery.
            </p>
            <div className="mt-5 rounded-full bg-[#FFF4E5] px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#2B160F]">
              Order Reference: {lastOrder.orderNumber}
            </div>
          </div>

          <div className="mt-10 grid gap-6 border-y border-[#EAD8C3] py-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#B87945]">
                Delivery Destination
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#2B160F]">
                {lastOrder.customer.address}
              </p>
              <p className="text-sm text-[#5A3022]">
                {lastOrder.customer.city}, {lastOrder.customer.postalCode}
              </p>
              <p className="mt-1 text-xs text-[#5A3022]">
                {lastOrder.customer.phone} • {lastOrder.customer.email}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#B87945]">
                Payment Summary
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#2B160F]">
                Cash on Delivery
              </p>
              <p className="text-sm text-[#5A3022]">
                Subtotal: {formatPrice(lastOrder.subtotal)}
              </p>
              <p className="text-sm text-[#5A3022]">
                Delivery:{" "}
                {lastOrder.deliveryFee === 0 ? "Free" : formatPrice(lastOrder.deliveryFee)}
              </p>
              <p className="mt-1 text-base font-extrabold text-[#2B160F]">
                Total Due: {formatPrice(lastOrder.total)}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B87945]">
              Items Ordered
            </h2>
            {lastOrder.items.map((item, idx) => (
              <div
                key={`${item.productId}-${idx}`}
                className="flex items-center justify-between text-sm"
              >
                <span className="font-semibold text-[#2B160F]">
                  {item.name} ({item.variant}) × {item.quantity}
                </span>
                <span className="font-bold text-[#2B160F]">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/shop"
              className="rounded-full bg-[#2B160F] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5] transition-colors hover:bg-[#B87945] hover:text-[#2B160F]"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="rounded-full border border-[#2B160F] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#2B160F] transition-colors hover:bg-[#EAD8C3]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
