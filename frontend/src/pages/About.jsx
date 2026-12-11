import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../animations/gsapHelpers";

const About = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power2.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#FFF4E5] pt-24 pb-20">
      <div className="bg-[#2B160F] py-16 text-[#FFF4E5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-14">
          <p className="about-reveal text-xs font-bold uppercase tracking-[0.28em] text-[#B87945]">
            Our Story
          </p>
          <h1 className="about-reveal mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Baked Slowly With Craft, Warmth & Honest Ingredients
          </h1>
          <p className="about-reveal mt-4 max-w-2xl text-sm leading-relaxed text-[#EAD8C3]/90 sm:text-base">
            From our artisan chocolate kitchen in Samundri, Sweet Fusion pairs classic European
            baking technique with rich everyday flavors made for real celebrations.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pt-16 sm:px-8 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="about-reveal rounded-3xl border border-[#EAD8C3] bg-[#2B160F] p-10 text-center">
            <img
              src="/products/chocolate-cake.png"
              alt="Sweet Fusion signature dark chocolate cake"
              className="mx-auto max-h-80 w-auto object-contain drop-shadow-2xl"
            />
          </div>

          <div className="about-reveal space-y-5">
            <h2 className="text-3xl font-extrabold text-[#2B160F]">
              Why Sweet Fusion Tastes Different
            </h2>
            <p className="text-sm leading-relaxed text-[#5A3022] sm:text-base">
              We started Sweet Fusion with a straightforward promise: never compromise on butter,
              dairy cream, or cocoa quality. Every batch of fudge brownie batter and ganache glaze
              is mixed fresh in-house each morning.
            </p>
            <p className="text-sm leading-relaxed text-[#5A3022] sm:text-base">
              Instead of relying on factory sponge mixes or synthetic stabilizers, our bakers temper
              real dark chocolate, roast hazelnuts in small pans, and layer every cake by hand so
              each slice stays soft and balanced.
            </p>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#EAD8C3] bg-white p-5">
                <p className="text-2xl font-extrabold text-[#B87945]">01</p>
                <p className="mt-2 text-sm font-bold text-[#2B160F]">Fresh Daily Batches</p>
                <p className="mt-1 text-xs text-[#5A3022]">
                  Ovens warm before dawn for maximum crumb tenderness.
                </p>
              </div>
              <div className="rounded-2xl border border-[#EAD8C3] bg-white p-5">
                <p className="text-2xl font-extrabold text-[#B87945]">02</p>
                <p className="mt-2 text-sm font-bold text-[#2B160F]">Belgian Couverture</p>
                <p className="mt-1 text-xs text-[#5A3022]">
                  Rich 70% dark cocoa balanced with smooth dairy cream.
                </p>
              </div>
              <div className="rounded-2xl border border-[#EAD8C3] bg-white p-5">
                <p className="text-2xl font-extrabold text-[#B87945]">03</p>
                <p className="mt-2 text-sm font-bold text-[#2B160F]">Custom Celebrations</p>
                <p className="mt-1 text-xs text-[#5A3022]">
                  Thoughtfully crafted cakes tailored to your table.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/shop"
                className="inline-block rounded-full bg-[#2B160F] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFF4E5] transition-colors hover:bg-[#B87945] hover:text-[#2B160F]"
              >
                Explore the Menu
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
