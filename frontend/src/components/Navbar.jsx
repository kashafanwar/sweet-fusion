import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Categories", to: "/#categories" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { totalItems, openDrawer } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setSearchOpen(false);
  };

  const isHomePage = location.pathname === "/";
  const useSolidBg = scrolled || !isHomePage || mobileOpen;

  const handleNavClick = (event, to) => {
    if (to === "/#categories") {
      event.preventDefault();
      setMobileOpen(false);
      if (location.pathname === "/") {
        const el = document.getElementById("categories");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      navigate("/#categories");
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setSearchQuery("");
    navigate(trimmed ? `/shop?search=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        useSolidBg
          ? "border-b border-[#573021]/60 bg-[#29160F]/95 shadow-lg shadow-black/25 backdrop-blur-md"
          : "bg-[#29160F]/80 backdrop-blur-xs"
      }`}
    >
      <nav className="mx-auto flex h-14 w-full max-w-[1240px] items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-10">
        <Link
          to="/"
          onClick={closeMenus}
          className="flex items-center gap-2 text-[#FFF3E5] transition-colors hover:text-[#B87945]"
        >
          <span className="font-serif-display text-xl italic font-semibold tracking-tight sm:text-2xl">
            Sweet Fusion
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#B87945]" />
        </Link>

        <div className="hidden items-center gap-5 lg:gap-6 md:flex">
          {navItems.map((item) => {
            if (item.to === "/#categories") {
              return (
                <a
                  key={item.label}
                  href="/#categories"
                  onClick={(e) => handleNavClick(e, item.to)}
                  className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E8D5C0] transition-colors hover:text-[#FFF3E5]"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === "/"}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "border-b border-[#B87945] pb-0.5 text-[#B87945]"
                      : "text-[#E8D5C0] hover:text-[#FFF3E5]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search desserts"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D5C0]/25 text-[#FFF3E5] transition-colors hover:border-[#B87945] hover:text-[#B87945]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open shopping cart"
            className="relative flex h-9 items-center gap-2 rounded-full border border-[#B87945]/50 bg-[#3B2118] px-3.5 text-[#FFF3E5] transition-all hover:border-[#B87945] hover:bg-[#573021]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <span className="text-xs font-bold tabular-nums">{totalItems}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-[#E8D5C0]/25 text-[#FFF3E5] md:hidden"
          >
            <span
              className={`h-0.5 w-4 bg-current transition-transform duration-300 ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4 bg-current transition-opacity duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4 bg-current transition-transform duration-300 ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {searchOpen && (
        <div className="border-t border-[#573021]/60 bg-[#29160F] px-5 py-3.5 sm:px-8">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-2xl items-center gap-3"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cakes, brownies, truffles, pastries..."
              autoFocus
              className="w-full rounded-full border border-[#B87945]/40 bg-[#3B2118] px-4 py-2 text-sm text-[#FFF3E5] placeholder-[#E8D5C0]/60 focus:border-[#B87945] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#B87945] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#29160F] transition-colors hover:bg-[#FFF3E5]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      <div
        className={`overflow-hidden border-t border-[#573021]/60 bg-[#29160F] transition-all duration-300 md:hidden ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {navItems.map((item) =>
            item.to === "/#categories" ? (
              <a
                key={item.label}
                href="/#categories"
                onClick={(e) => handleNavClick(e, item.to)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.15em] text-[#E8D5C0] hover:bg-[#3B2118] hover:text-[#FFF3E5]"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === "/"}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.15em] ${
                    isActive
                      ? "bg-[#3B2118] text-[#B87945]"
                      : "text-[#E8D5C0] hover:bg-[#3B2118] hover:text-[#FFF3E5]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
          <Link
            to="/cart"
            onClick={closeMenus}
            className="mt-2 rounded-full bg-[#B87945] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-[0.18em] text-[#29160F]"
          >
            View Cart ({totalItems})
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
