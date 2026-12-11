import ProductCard from "./ProductCard";

const ProductGrid = ({
  products,
  onQuickView,
  emptyMessage = "No desserts match your filters.",
}) => {
  if (!products || products.length === 0) {
    return (
      <div className="bg-[#F5EBDD] px-6 py-20 text-center">
        <p className="font-serif-display text-3xl italic text-[#2B160F]">
          {emptyMessage}
        </p>

        <p className="mt-3 text-sm text-[#76513B]">
          Try another collection or clear your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.productId || product.slug}
          product={product}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};

export default ProductGrid;