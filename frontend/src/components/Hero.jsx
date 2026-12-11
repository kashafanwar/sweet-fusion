
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../animations/gsapHelpers";

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
      });

      gsap.from(".hero-cake", {
        y: 30,
        scale: 0.94,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleExploreClick = () => {
    document.getElementById("cake-section")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#210F09] pt-28 pb-12 text-[#FFF4E5]"
    >
      {/* Background lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 76% 48%, rgba(184,121,69,0.22), transparent 48%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] items-center gap-8 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">

        {/* LEFT CONTENT */}
        <div className="relative z-10">
          <p className="hero-animate mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#C58A55]">
            <span className="h-px w-10 bg-[#C58A55]" />
            Sweet Fusion Artisan Kitchen
          </p>

          <h1 className="hero-animate max-w-[700px] font-serif-display text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl xl:text-[88px]">
            Indulge in

            <span className="block italic text-[#D49A61]">
              something
            </span>

            <span className="block">
              extraordinary.
            </span>
          </h1>

          <p className="hero-animate mt-8 max-w-[620px] text-base leading-[2] text-[#EAD8C3]/75 sm:text-lg">
            A world of handcrafted chocolate, delicate patisserie and
            unforgettable moments. Created slowly, savoured beautifully.
          </p>

          <div className="hero-animate mt-10 flex flex-wrap items-center gap-8">
            <Link
              to="/about"
              className="group flex items-center gap-8 bg-[#C58A55] px-9 py-6 text-xs font-bold uppercase tracking-[0.17em] text-[#210F09] transition-all duration-300 hover:bg-[#F0D4B5]"
            >
              Discover Our World
              <span className="text-xl transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </Link>

            <Link
              to="/shop"
              className="group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.15em] text-[#FFF4E5] transition-colors hover:text-[#D49A61]"
            >
              Explore Collection
              <span className="text-xl transition-transform group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>

          <div className="hero-animate mt-16 max-w-[650px] border-t border-[#C58A55]/25 pt-6">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C58A55]">
              Crafted with passion · Served with love
            </p>
          </div>
        </div>

        {/* RIGHT SIDE — ASSEMBLED CAKE */}
        <div className="hero-cake relative flex min-h-[420px] items-center justify-center lg:min-h-[650px]">

          {/* Warm spotlight */}
          <div className="pointer-events-none absolute h-[75%] w-[75%] rounded-full bg-[#B87945]/10 blur-[100px]" />

          {/* Decorative circle */}
          <div className="pointer-events-none absolute h-[90%] w-[90%] rounded-full border border-[#C58A55]/10" />

          {/* Actual assembled cake */}
          <img
            src="/products/chocolate-cake.png"
            alt="Sweet Fusion signature assembled chocolate cake"
            fetchPriority="high"
            className="relative z-10 max-h-[570px] w-full max-w-[680px] object-contain drop-shadow-[0_35px_45px_rgba(0,0,0,0.55)]"
          />

          {/* Signature label */}
          <div className="absolute bottom-2 right-0 z-20 hidden border-l border-[#C58A55] pl-6 sm:block">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#D49A61]">
              Signature Creation
            </p>
            <p className="mt-2 font-serif-display text-xl italic text-[#FFF4E5]">
              Chocolate Fudge Cake
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;