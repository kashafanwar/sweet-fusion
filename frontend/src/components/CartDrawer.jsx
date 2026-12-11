import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";
import QuantitySelector from "./QuantitySelector";

const CartDrawer = () => {
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    total,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <div
      className={`fixed inset-0 z-[100] transition-opacity duration-300 ${
        isDrawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isDrawerOpen}
    >
      <div
        onClick={closeDrawer}
        className="absolute inset-0 bg-[#2B160F]/70 backdrop-blur-xs"
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#FFF4E5] text-[#2B160F] shadow-2xl transition-transform duration-300 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#EAD8C3] px-6 py-5">
          <div>
            <h2 className="text-lg font-bold uppercase tracking-wider text-[#2B160F]">
              Your Bakery Bag
            </h2>
            <p className="text-xs text-[#5A3022]">
              {totalItems} {totalItems === 1 ? "item" : "items"} selected
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAD8C3] text-lg text-[#2B160F] transition-colors hover:bg-[#EAD8C3]"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#EAD8C3] text-[#5A3022]">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <p className="text-base font-semibold text-[#2B160F]">Your cart is empty</p>
              <p className="mt-1 max-w-xs text-sm text-[#5A3022]">
                Explore our handcrafted cakes, brownies, and Belgian chocolates to start your order.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="mt-6 rounded-full bg-[#2B160F] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5] transition-colors hover:bg-[#5A3022]"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 rounded-xl border border-[#EAD8C3] bg-white p-3.5 shadow-xs"
                >
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-[#FFF4E5] p-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-[#2B160F]">{item.name}</h3>
                        <p className="text-xs text-[#5A3022]">{item.variant}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-xs font-semibold text-[#5A3022] underline hover:text-[#2B160F]"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <QuantitySelector
                        size="sm"
                        quantity={item.quantity}
                        onDecrease={() => updateQuantity(item.key, item.quantity - 1)}
                        onIncrease={() => updateQuantity(item.key, item.quantity + 1)}
                      />
                      <span className="text-sm font-bold text-[#2B160F]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#EAD8C3] bg-white px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#5A3022]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#2B160F]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5A3022]">
                <span>Delivery</span>
                <span className="font-semibold text-[#2B160F]">
                  {deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EAD8C3] pt-2 text-base font-bold text-[#2B160F]">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="rounded-full border border-[#2B160F] py-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-[#2B160F] transition-colors hover:bg-[#EAD8C3]"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="rounded-full bg-[#2B160F] py-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-[#FFF4E5] transition-colors hover:bg-[#5A3022]"
              >
                Checkout
              </Link>
            </div>

            <button
              type="button"
              onClick={clearCart}
              className="mt-3 w-full text-center text-xs font-semibold uppercase tracking-wider text-[#5A3022] hover:text-[#2B160F]"
            >
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
