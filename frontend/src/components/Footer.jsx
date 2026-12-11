import { useState } from "react";
import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { subscribeToNewsletter } from "../services/api";

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (event) => {
    event.preventDefault();

    const trimmed = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setIsError(true);
      setStatusMessage("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setIsError(false);
    setStatusMessage("");

    try {
      await subscribeToNewsletter(trimmed);
      setStatusMessage("Thank you for joining our newsletter.");
      setEmail("");
    } catch {
      setIsError(true);
      setStatusMessage("Subscription failed. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#1D0D08] text-[#FFF4E5]">
      <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-20 sm:px-8 lg:px-14">
        <div className="grid gap-14 border-b border-[#B87945]/20 pb-16 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="font-serif-display text-4xl italic text-[#FFF4E5]"
            >
              Sweet Fusion.
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#EAD8C3]/65">
              A world of handcrafted sweetness. Discover rich chocolate,
              delicate pastries, and desserts made for life's special moments.
            </p>

            <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C18A5A]">
              Made With Love & Cocoa
            </p>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C18A5A]">
              Explore
            </h3>

            <ul className="mt-7 space-y-4 text-sm text-[#EAD8C3]/75">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition-colors hover:text-white">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-white">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C18A5A]">
              Collections
            </h3>

            <ul className="mt-7 space-y-4 text-sm text-[#EAD8C3]/75">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/shop?category=${category.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C18A5A]">
              Stay In The Loop
            </h3>

            <p className="mt-7 text-sm leading-7 text-[#EAD8C3]/65">
              Join our newsletter for new collections, seasonal creations,
              and special announcements.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>

              <div className="flex border-b border-[#B87945]/60 pb-3">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#EAD8C3]/40"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="text-xs font-bold uppercase tracking-wider text-[#D7A16B] transition-colors hover:text-white disabled:opacity-50"
                >
                  {submitting ? "..." : "Join →"}
                </button>
              </div>

              {statusMessage && (
                <p
                  className={`mt-3 text-xs ${
                    isError ? "text-red-300" : "text-[#D7A16B]"
                  }`}
                >
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-[10px] uppercase tracking-[0.15em] text-[#EAD8C3]/45 sm:flex-row">
          <p>© {CURRENT_YEAR} Sweet Fusion. All Rights Reserved.</p>
          <p>Crafted For The Love Of Desserts.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;