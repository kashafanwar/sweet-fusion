
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import Cakeanimation from "../components/Cakeanimation";
import ChocolateDrip from "../components/ChocolateDrip";
import CategoryCard from "../components/CategoryCard";
import ProductGrid from "../components/ProductGrid";
import QuickViewModal from "../components/QuickViewModal";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";
import { categories } from "../data/categories";
import { products } from "../data/products";
import { gsap, prefersReducedMotion } from "../animations/gsapHelpers";

const Home = () => {
  const categoriesRef = useRef(null);
  const featuredRef = useRef(null);
  const storyRef = useRef(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const featuredProducts = products
    .filter((product) => product.featured)
    .slice(0, 8);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".sf-reveal").forEach((element) => {
        gsap.from(element, {
          y: 35,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="overflow-x-clip bg-[#FFF3E5]">

      <Cakeanimation />

      <ChocolateDrip />

      <section
        id="categories"
        ref={categoriesRef}
        className="sf-section bg-[#FFF3E5]"
      >
        <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-20">

          <div className="sf-section-heading">
            <div>
              <p className="sf-eyebrow">Explore Our World</p>
              <h2 className="sf-heading">
                Made to be
                <span> savoured.</span>
              </h2>
            </div>

            <Link to="/shop" className="sf-text-link sf-dark-link">
              View All Collections →
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard
                key={category.slug}
                category={category}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="featured"
        ref={featuredRef}
        className="sf-section bg-[#F2E5D5]"
      >
        <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-20">

          <div className="sf-section-heading">
            <div>
              <p className="sf-eyebrow">The Signature Collection</p>
              <h2 className="sf-heading">
                Our finest
                <span> creations.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[#715344]">
                Discover the creations that define our kitchen.
                Carefully crafted desserts, made with the finest
                ingredients and a little imagination.
              </p>
            </div>

            <Link to="/shop" className="sf-text-link sf-dark-link">
              Shop All Desserts →
            </Link>
          </div>

          <div className="mt-12">
            <ProductGrid
              products={featuredProducts}
              onQuickView={setQuickViewProduct}
            />
          </div>

          <div className="mt-14 flex justify-center">
            <Link to="/shop" className="sf-primary-btn sf-dark-btn">
              Explore Full Collection
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        ref={storyRef}
        className="relative overflow-hidden bg-[#21100B] py-24 text-[#FFF3E5] sm:py-32"
      >
        <div className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-[#9B572C]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-[1450px] items-center gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:px-20">

          <div className="sf-reveal relative">
            <div className="absolute -inset-5 border border-[#C28A55]/20" />

            <img
              src="/products/lotus-cake.png"
              alt="Artisan dessert from Sweet Fusion"
              loading="lazy"
              className="relative z-10 mx-auto max-h-[500px] w-full object-contain drop-shadow-2xl"
            />

            <p className="absolute bottom-4 left-4 z-20 font-serif-display text-5xl italic text-[#D5A16D]">
              Crafted with love.
            </p>
          </div>

          <div className="sf-reveal relative z-10">
            <p className="sf-eyebrow">Our Philosophy</p>

            <h2 className="mt-5 font-serif-display text-5xl leading-[1.05] sm:text-7xl">
              Not just dessert.
              <br />
              <span className="italic text-[#D5A16D]">
                An experience.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-sm leading-8 text-[#E7D4C1]/75 sm:text-base">
              At Sweet Fusion, every creation begins with a passion
              for flavour, texture and detail. From rich chocolate
              ganache to delicate layers of cake, we believe the
              smallest details make the sweetest memories.
            </p>

            <Link
              to="/about"
              className="sf-text-link mt-9 inline-flex"
            >
              Discover Our Story →
            </Link>

            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/15 pt-8">
              <div>
                <p className="font-serif-display text-3xl text-[#D5A16D]">
                  Crafted
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/50">
                  In small batches
                </p>
              </div>

              <div>
                <p className="font-serif-display text-3xl text-[#D5A16D]">
                  Inspired
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/50">
                  By fine patisserie
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section
        id="contact-home"
        className="sf-section bg-[#FFF3E5]"
      >
        <div className="mx-auto grid max-w-[1450px] gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-20">

          <div className="sf-reveal">
            <p className="sf-eyebrow">Let's Make It Special</p>

            <h2 className="sf-heading">
              Your moments,
              <span> our creations.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-[#715344]">
              From birthdays to celebrations and custom dessert
              orders, let us create something unforgettable
              for your special moments.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#D8C3AE] pt-7">
              <div>
                <p className="sf-eyebrow">Visit Our Kitchen</p>
                <p className="mt-2 text-sm font-semibold text-[#29160F]">
                  Main Bakery Avenue, Samundri, Pakistan
                </p>
              </div>

              <div>
                <p className="sf-eyebrow">Opening Hours</p>
                <p className="mt-2 text-sm font-semibold text-[#29160F]">
                  Monday – Sunday: 9 AM – 11 PM
                </p>
              </div>

              <div>
                <p className="sf-eyebrow">Get In Touch</p>
                <p className="mt-2 text-sm font-semibold text-[#29160F]">
                  +92 300 555 0194
                </p>
                <p className="mt-1 text-sm text-[#715344]">
                  orders@sweetfusion.pk
                </p>
              </div>
            </div>
          </div>

          <div className="sf-reveal">
            <ContactForm />
          </div>
        </div>
      </section>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

    </main>
  );
};

export default Home;