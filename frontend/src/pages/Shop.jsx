import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";
import SortDropdown from "../components/SortDropdown";
import ProductGrid from "../components/ProductGrid";
import QuickViewModal from "../components/QuickViewModal";
import { categories as localCategories } from "../data/categories";
import { products as localProducts } from "../data/products";
import { fetchProducts } from "../services/api";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "all";
  const searchQuery = searchParams.get("search") || "";

  const [sortBy, setSortBy] = useState("featured");
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [catalogProducts, setCatalogProducts] = useState(localProducts);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((res) => {
        if (active && Array.isArray(res?.data) && res.data.length > 0) {
          setCatalogProducts(res.data);
        }
      })
      .catch(() => {
        if (active) {
          setCatalogProducts(localProducts);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCategoryChange = (slug) => {
    const next = new URLSearchParams(searchParams);
    if (slug === "all") {
      next.delete("category");
    } else {
      next.set("category", slug);
    }
    setSearchParams(next);
  };

  const handleSearchChange = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set("search", value);
    } else {
      next.delete("search");
    }
    setSearchParams(next);
  };

  const handleClearFilters = () => {
    setSortBy("featured");
    setBestsellerOnly(false);
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let result = [...catalogProducts];

    if (selectedCategory !== "all") {
      result = result.filter(
        (item) => item.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (bestsellerOnly) {
      result = result.filter((item) => item.bestseller || item.featured);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.shortDescription.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "rating-desc") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [catalogProducts, selectedCategory, bestsellerOnly, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== "all" ||
    searchQuery.trim() !== "" ||
    bestsellerOnly ||
    sortBy !== "featured";

  return (
    <div className="min-h-screen bg-[#FFF4E5] pt-24 pb-20">
      <div className="bg-[#2B160F] py-14 text-[#FFF4E5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-14">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#B87945]">
            Artisan Menu
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Sweet Fusion Patisserie Shop
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#EAD8C3]/85 sm:text-base">
            Explore every handcrafted cake, brownie box, glazed donut, and Belgian chocolate
            creation available for fresh delivery.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pt-10 sm:px-8 lg:px-14">
        <div className="rounded-2xl border border-[#EAD8C3] bg-[#FFF4E5] p-5 shadow-xs sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <CategoryFilter
              categories={localCategories}
              activeCategory={selectedCategory}
              onSelect={handleCategoryChange}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="w-full sm:w-64">
                <SearchBar value={searchQuery} onChange={handleSearchChange} />
              </div>
              <SortDropdown value={sortBy} onChange={setSortBy} />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAD8C3] pt-4">
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2B160F]">
                <input
                  type="checkbox"
                  checked={bestsellerOnly}
                  onChange={(e) => setBestsellerOnly(e.target.checked)}
                  className="h-4 w-4 accent-[#2B160F]"
                />
                <span>Featured & Bestsellers Only</span>
              </label>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs font-bold uppercase tracking-wider text-[#B87945] underline hover:text-[#2B160F]"
                >
                  Clear Filters
                </button>
              )}
            </div>

            <p className="text-xs font-semibold text-[#5A3022]">
              Showing {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "dessert" : "desserts"}
            </p>
          </div>
        </div>

        <div className="mt-10">
          <ProductGrid
            products={filteredProducts}
            onQuickView={(product) => setQuickViewProduct(product)}
          />
        </div>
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

export default Shop;
