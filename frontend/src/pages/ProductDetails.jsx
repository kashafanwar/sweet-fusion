import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import QuantitySelector from "../components/QuantitySelector";
import ProductGrid from "../components/ProductGrid";
import QuickViewModal from "../components/QuickViewModal";
import { products as localProducts } from "../data/products";
import { fetchProductDetail } from "../services/api";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/formatPrice";

const ProductDetailsContent = ({ slug, fallbackProduct }) => {
  const { addToCart } = useCart();

  const [product, setProduct] = useState(fallbackProduct);
  const [selectedVariant, setSelectedVariant] = useState(
    () => fallbackProduct?.variants?.[0] || { label: "Standard", priceModifier: 0 }
  );
  const [quantity, setQuantity] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    let active = true;
    fetchProductDetail(slug)
      .then((res) => {
        if (active && res?.data) {
          setProduct(res.data);
          setSelectedVariant(
            res.data.variants?.[0] || { label: "Standard", priceModifier: 0 }
          );
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [slug]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return localProducts
      .filter(
        (item) => item.category === product.category && item.productId !== product.productId
      )
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#FFF4E5] px-6 pt-24 text-center">
        <h1 className="text-3xl font-bold text-[#2B160F]">Dessert Not Found</h1>
        <p className="mt-2 text-sm text-[#5A3022]">
          The item you requested is currently unavailable.
        </p>
        <Link
          to="/shop"
          className="mt-6 rounded-full bg-[#2B160F] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const unitPrice = product.price + (selectedVariant?.priceModifier || 0);
  const variants =
    product.variants && product.variants.length > 0
      ? product.variants
      : [{ label: "Standard", priceModifier: 0 }];

  return (
    <div className="min-h-screen bg-[#FFF4E5] pt-28 pb-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-14">
        <nav className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A3022]">
          <Link to="/" className="hover:text-[#B87945]">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#B87945]">
            Shop
          </Link>
          <span>/</span>
          <Link
            to={`/shop?category=${product.category}`}
            className="hover:text-[#B87945]"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#2B160F]">{product.name}</span>
        </nav>

        <div className="grid items-center gap-10 rounded-3xl border border-[#EAD8C3] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative flex min-h-[340px] items-center justify-center rounded-2xl bg-[#FFF4E5] p-8 sm:min-h-[440px]">
            {product.badge && (
              <span className="absolute left-5 top-5 rounded-full bg-[#2B160F] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFF4E5]">
                {product.badge}
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[360px] w-auto object-contain drop-shadow-xl"
            />
          </div>

          <div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#B87945]">
              <span>{product.category}</span>
              <span>•</span>
              <span>
                ★ {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#2B160F] sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-3xl font-extrabold text-[#2B160F]">
              {formatPrice(unitPrice)}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#5A3022] sm:text-base">
              {product.description}
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                Select Size / Option
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {variants.map((variant) => (
                  <button
                    key={variant.label}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                      selectedVariant.label === variant.label
                        ? "bg-[#2B160F] text-[#FFF4E5]"
                        : "border border-[#EAD8C3] bg-[#FFF4E5] text-[#2B160F] hover:border-[#B87945]"
                    }`}
                  >
                    {variant.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#5A3022]">
                  Quantity
                </p>
                <QuantitySelector
                  quantity={quantity}
                  onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                  onIncrease={() => setQuantity((q) => q + 1)}
                />
              </div>

              <div className="flex-1 pt-6">
                <button
                  type="button"
                  onClick={() => addToCart(product, quantity, selectedVariant)}
                  className="w-full rounded-full bg-[#2B160F] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5] transition-colors hover:bg-[#B87945] hover:text-[#2B160F]"
                >
                  Add to Cart • {formatPrice(unitPrice * quantity)}
                </button>
              </div>
            </div>

            {product.ingredients && product.ingredients.length > 0 && (
              <div className="mt-8 border-t border-[#EAD8C3] pt-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#2B160F]">
                  Key Ingredients
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="rounded-full bg-[#FFF4E5] px-3.5 py-1.5 text-xs font-medium text-[#5A3022]"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-[#2B160F]">
                You May Also Enjoy
              </h2>
              <Link
                to={`/shop?category=${product.category}`}
                className="text-xs font-bold uppercase tracking-wider text-[#B87945] hover:text-[#2B160F]"
              >
                View All {product.category} →
              </Link>
            </div>
            <div className="mt-8">
              <ProductGrid
                products={relatedProducts}
                onQuickView={(item) => setQuickViewProduct(item)}
              />
            </div>
          </section>
        )}
      </div>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
};

const ProductDetails = () => {
  const { slug } = useParams();

  const fallbackProduct = useMemo(
    () =>
      localProducts.find((item) => item.slug === slug || String(item.productId) === slug) ||
      null,
    [slug]
  );

  return <ProductDetailsContent key={slug} slug={slug} fallbackProduct={fallbackProduct} />;
};

export default ProductDetails;
