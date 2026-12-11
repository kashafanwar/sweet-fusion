const CategoryFilter = ({ categories, activeCategory, onSelect }) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => onSelect("all")}
        className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
          activeCategory === "all"
            ? "bg-[#2B160F] text-[#FFF4E5]"
            : "border border-[#EAD8C3] bg-white text-[#5A3022] hover:border-[#B87945] hover:text-[#2B160F]"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.slug}
          type="button"
          onClick={() => onSelect(cat.slug)}
          className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeCategory === cat.slug
              ? "bg-[#2B160F] text-[#FFF4E5]"
              : "border border-[#EAD8C3] bg-white text-[#5A3022] hover:border-[#B87945] hover:text-[#2B160F]"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
