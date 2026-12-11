import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";
import QuantitySelector from "../components/QuantitySelector";

const Cart = () => {
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    total,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <div className="min-h-screen bg-[#FFF4E5] pt-28 pb-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EAD8C3] pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#B87945]">
              Order Review
            </p>
            <h1 className="mt-1 text-3xl font-extrabold text-[#2B160F] sm:text-4xl">
              Shopping Cart ({totalItems})
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-bold uppercase tracking-wider text-[#5A3022] underline hover:text-[#2B160F]"
            >
              Clear Entire Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#EAD8C3] bg-white px-6 py-20 text-center shadow-xs">
            <h2 className="font-serif-display text-3xl italic font-semibold text-[#2B160F]">
              Your bakery bag is empty
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#5A3022]">
              Browse our fresh chocolate cakes, fudge brownies, and glazed donuts to build your
              order.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-block rounded-full bg-[#2B160F] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5] transition-colors hover:bg-[#B87945] hover:text-[#2B160F]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-col gap-5 rounded-2xl border border-[#EAD8C3] bg-white p-5 shadow-xs sm:flex-row sm:items-center"
                >
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-[#FFF4E5] p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex-1">
                    <Link
                      to={`/product/${item.slug}`}
                      className="text-lg font-bold text-[#2B160F] hover:text-[#B87945]"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs font-medium text-[#5A3022]">
                      Option: {item.variant} • Unit Price: {formatPrice(item.price)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <QuantitySelector
                      quantity={item.quantity}
                      onDecrease={() => updateQuantity(item.key, item.quantity - 1)}
                      onIncrease={() => updateQuantity(item.key, item.quantity + 1)}
                    />
                    <div className="min-w-[100px] text-right">
                      <p className="text-base font-extrabold text-[#2B160F]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="mt-1 text-xs font-semibold text-[#5A3022] underline hover:text-[#2B160F]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-2xl border border-[#EAD8C3] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold uppercase tracking-wider text-[#2B160F]">
                  Order Summary
                </h2>

                <div className="mt-6 space-y-3 border-b border-[#EAD8C3] pb-5 text-sm">
                  <div className="flex justify-between text-[#5A3022]">
                    <span>Items Subtotal</span>
                    <span className="font-bold text-[#2B160F]">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#5A3022]">
                    <span>Delivery Fee</span>
                    <span className="font-bold text-[#2B160F]">
                      {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                    </span>
                  </div>
                  <p className="text-xs text-[#B87945]">
                    {subtotal >= 3000
                      ? "Complimentary delivery unlocked on your order."
                      : `Add ${formatPrice(3000 - subtotal)} more for free delivery.`}
                  </p>
                </div>

                <div className="mt-5 flex justify-between text-lg font-extrabold text-[#2B160F]">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <Link
                  to="/checkout"
                  className="mt-6 block w-full rounded-full bg-[#2B160F] py-3.5 text-center text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5] transition-colors hover:bg-[#B87945] hover:text-[#2B160F]"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  to="/shop"
                  className="mt-3 block w-full rounded-full border border-[#EAD8C3] py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#5A3022] transition-colors hover:border-[#2B160F] hover:text-[#2B160F]"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
