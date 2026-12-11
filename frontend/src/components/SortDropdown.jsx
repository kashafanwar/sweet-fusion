const SortDropdown = ({ value, onChange }) => {
  return (
    <div className="w-full sm:w-auto">
      <label htmlFor="shop-sort-select" className="sr-only">
        Sort products
      </label>
      <select
        id="shop-sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-full border border-[#EAD8C3] bg-white px-4 py-2.5 text-sm font-medium text-[#2B160F] focus:border-[#B87945] focus:outline-none sm:w-52"
      >
        <option value="featured">Sort: Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="name-desc">Name: Z to A</option>
        <option value="rating-desc">Highest Rated</option>
      </select>
    </div>
  );
};

export default SortDropdown;
