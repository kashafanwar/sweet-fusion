const SearchBar = ({ value, onChange, placeholder = "Search cakes, cupcakes, brownies..." }) => {
  return (
    <div className="relative w-full">
      <label htmlFor="shop-search-input" className="sr-only">
        Search desserts
      </label>
      <input
        id="shop-search-input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-[#EAD8C3] bg-white py-2.5 pl-10 pr-4 text-sm text-[#2B160F] placeholder-[#5A3022]/60 focus:border-[#B87945] focus:outline-none"
      />
      <svg
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A3022]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </div>
  );
};

export default SearchBar;
