import { Link } from "react-router-dom";

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/shop?category=${category.slug}`}
      className="group mx-auto flex w-full max-w-[420px] flex-col overflow-hidden rounded-2xl border border-[#E8D5C0] bg-[#FFF9F2] p-3 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      {/* IMAGE */}
      <div className="relative flex h-[230px] items-center justify-center overflow-hidden rounded-xl bg-[#F5E6D7]">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-110"
        />

        {/* Arrow */}
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-lg text-[#35170D] shadow-sm transition-all group-hover:bg-[#35170D] group-hover:text-white">
          ↗
        </span>
      </div>

      {/* CONTENT */}
      <div className="px-2 pb-2 pt-4">
        <h3 className="font-serif text-2xl font-semibold text-[#35170D]">
          {category.name}
        </h3>

        <p className="mt-1 line-clamp-2 text-sm leading-5 text-[#806858]">
          {category.description}
        </p>

        {/* BUTTON */}
        <div className="mt-4">
          <span className="inline-flex items-center justify-center gap-3 rounded-full bg-[#35170D] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFF3E5] transition-colors group-hover:bg-[#A7653C]">
            Explore
            <span className="text-base">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;