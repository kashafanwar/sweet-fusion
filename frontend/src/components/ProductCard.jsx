import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";

const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();

  const rating = Number(product.rating) || 0;

  return (
    <article className="product-card group flex flex-col bg-[#F5EBDD]">
      <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden bg-[#EAD8C3]">
        {product.badge && (
          <span className="absolute left-4 top-4 z-10 bg-[#2B160F] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#FFF4E5]">
            {product.badge}
          </span>
        )}

        <Link
          to={`/product/${product.slug}`}
          className="flex h-full w-full items-center justify-center p-7"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-4 left-4 right-4 translate-y-3 bg-[#2B160F] py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFF4E5] opacity-0 transition-all duration-300 hover:bg-[#B87945] hover:text-[#2B160F] group-hover:translate-y-0 group-hover:opacity-100"
          >
            Quick View
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col px-4 pb-5 pt-5 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9B633D]">
            {product.category}
          </span>

          {rating > 0 && (
            <span className="text-xs text-[#8B5B37]">
              ★ {rating.toFixed(1)}
            </span>
          )}
        </div>

        <Link to={`/product/${product.slug}`}>
          <h3 className="mt-2 font-serif-display text-xl text-[#2B160F] transition-colors group-hover:text-[#9B633D]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[#76513B]">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#D8C3AC] pt-4">
          <span className="text-base font-bold text-[#2B160F]">
            {formatPrice(product.price)}
          </span>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, 1)}
            className="bg-[#2B160F] px-4 py-3 text-[9px] font-bold uppercase tracking-[0.15em] text-[#FFF4E5] transition-all hover:bg-[#B87945] hover:text-[#2B160F] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {product.inStock ? "Add to Bag +" : "Sold Out"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;