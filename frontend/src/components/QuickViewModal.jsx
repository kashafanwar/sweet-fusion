import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";
import QuantitySelector from "./QuantitySelector";

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const variants = product.variants && product.variants.length > 0
    ? product.variants
    : [{ label: "Standard", priceModifier: 0 }];

  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const [quantity, setQuantity] = useState(1);

  const unitPrice = product.price + (selectedVariant?.priceModifier || 0);

  const handleAdd = () => {
    addToCart(product, quantity, selectedVariant);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#2B160F]/75 px-4 py-6 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-[#FFF4E5] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#EAD8C3] text-xl text-[#2B160F] transition-colors hover:bg-[#EAD8C3]"
        >
          ×
        </button>

        <div className="grid items-center gap-6 sm:grid-cols-2">
          <div className="flex h-64 items-center justify-center rounded-xl bg-white p-5">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-contain"
            />
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B87945]">
              {product.category} • ★ {product.rating.toFixed(1)}
            </p>
            <h2 id="quick-view-title" className="mt-1.5 text-2xl font-bold text-[#2B160F]">
              {product.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5A3022]">
              {product.description}
            </p>

            <p className="mt-4 text-2xl font-extrabold text-[#2B160F]">
              {formatPrice(unitPrice)}
            </p>

            {variants.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                  Select Size / Pack
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {variants.map((variant) => (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        selectedVariant.label === variant.label
                          ? "bg-[#2B160F] text-[#FFF4E5]"
                          : "border border-[#EAD8C3] bg-white text-[#5A3022] hover:border-[#B87945]"
                      }`}
                    >
                      {variant.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                Quantity
              </span>
              <QuantitySelector
                quantity={quantity}
                onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                onIncrease={() => setQuantity((q) => q + 1)}
              />
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 rounded-full bg-[#2B160F] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#FFF4E5] transition-colors hover:bg-[#B87945] hover:text-[#2B160F]"
              >
                Add to Cart • {formatPrice(unitPrice * quantity)}
              </button>
              <Link
                to={`/product/${product.slug}`}
                onClick={onClose}
                className="rounded-full border border-[#2B160F] px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#2B160F] transition-colors hover:bg-[#EAD8C3]"
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
