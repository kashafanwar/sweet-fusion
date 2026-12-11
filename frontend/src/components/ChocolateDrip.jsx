import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const fallingDrops = [
  { left: "10%", delay: "0s", duration: "2.8s", size: 13 },
  { left: "25%", delay: "1.2s", duration: "3.2s", size: 10 },
  { left: "43%", delay: "0.5s", duration: "2.5s", size: 15 },
  { left: "61%", delay: "1.8s", duration: "3s", size: 11 },
  { left: "78%", delay: "0.8s", duration: "2.7s", size: 14 },
  { left: "92%", delay: "1.5s", duration: "3.4s", size: 10 },
];

export default function ChocolateDrip() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          y: 45,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[580px] overflow-hidden bg-[#FFF3E5] px-6 pb-28 pt-48 md:min-h-[650px] md:pt-56"
    >
      {/* CHOCOLATE DRIP */}
      <div className="absolute left-0 top-0 z-10 h-[155px] w-full md:h-[190px]">

        {/* MAIN CHOCOLATE SHAPE */}
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id="realChocolate"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#71371F" />
              <stop offset="25%" stopColor="#512414" />
              <stop offset="65%" stopColor="#35170D" />
              <stop offset="100%" stopColor="#241008" />
            </linearGradient>

            <linearGradient
              id="chocolateShine"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#C17A4A" stopOpacity=".5" />
              <stop offset="100%" stopColor="#C17A4A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Organic flowing chocolate edge */}
          <path
            d="
              M0 0
              H1440
              V95

              C1400 95 1390 110 1370 125
              C1345 145 1320 140 1305 115
              C1285 82 1280 55 1250 58
              C1215 60 1210 100 1195 132
              C1178 168 1145 175 1125 143
              C1105 112 1095 80 1065 85
              C1030 90 1025 120 1005 145
              C980 180 945 177 930 140
              C915 105 910 65 880 65
              C850 65 842 100 825 128
              C805 160 775 162 755 132
              C730 95 725 55 690 58
              C655 62 650 115 630 145
              C610 180 575 180 555 145
              C535 110 530 75 500 80
              C470 85 465 125 445 150
              C420 180 390 168 375 135
              C355 95 350 55 320 60
              C285 65 275 110 255 140
              C235 172 205 170 190 135
              C175 100 165 65 135 68
              C105 70 100 115 80 140
              C55 172 25 165 0 125
              Z
            "
            fill="url(#realChocolate)"
          />

          {/* Soft glossy surface */}
          <path
            d="M0 12 H1440 V35 H0 Z"
            fill="url(#chocolateShine)"
          />

          {/* Subtle highlight on flowing edge */}
          <path
            d="
              M0 125
              C25 165 55 172 80 140
              C100 115 105 70 135 68
              C165 65 175 100 190 135
              C205 170 235 172 255 140
            "
            fill="none"
            stroke="#A65D37"
            strokeWidth="3"
            opacity=".22"
          />
        </svg>

        {/* FALLING CHOCOLATE DROPLETS */}
        {fallingDrops.map((drop, index) => (
          <span
            key={index}
            className="chocolate-falling-drop"
            style={{
              left: drop.left,
              width: `${drop.size}px`,
              height: `${drop.size * 1.5}px`,
              animationDelay: drop.delay,
              animationDuration: drop.duration,
            }}
          />
        ))}
      </div>

      {/* CONTENT BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-[#EAC9A8]/30 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#E7BE99]/30 blur-[110px]" />

      {/* MAIN CONTENT */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto max-w-4xl text-center"
      >
        <p className="mb-6 text-[10px] font-semibold tracking-[6px] text-[#9B5834] uppercase md:text-xs">
          Made for Chocolate Lovers
        </p>

        <h2 className="font-serif text-5xl leading-[1.1] text-[#35170D] sm:text-6xl md:text-7xl lg:text-8xl">
          Life is Better
          <br />
          With
          <span className="ml-3 italic text-[#9B5834]">
            Chocolate.
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[#765343] md:text-base">
          A little drizzle, a lot of happiness. Experience the
          irresistible taste of handcrafted chocolate desserts,
          made with rich flavours and a whole lot of love.
        </p>

        {/* DECORATIVE DIVIDER */}
        <div className="mt-10 flex items-center justify-center gap-5">
          <span className="h-px w-14 bg-[#B77B52]/60" />

          <span className="text-sm text-[#9B5834]">✦</span>

          <span className="text-[10px] tracking-[4px] text-[#9B5834] uppercase">
            Pure Chocolate Bliss
          </span>

          <span className="text-sm text-[#9B5834]">✦</span>

          <span className="h-px w-14 bg-[#B77B52]/60" />
        </div>

        <a
          href="#categories"
          className="group mt-10 inline-flex items-center gap-4 rounded-full bg-[#35170D] px-8 py-4 text-xs font-semibold tracking-[2px] text-[#FFF0DF] transition-all duration-300 hover:-translate-y-1 hover:bg-[#71371F]"
        >
          DISCOVER OUR TREATS

          <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </a>
      </div>

      {/* DROPLET ANIMATION CSS */}
      <style>{`
        .chocolate-falling-drop {
          position: absolute;
          top: 105px;
          z-index: 5;
          display: block;
          border-radius: 50% 50% 55% 55%;
          background: linear-gradient(
            110deg,
            #71371F 0%,
            #35170D 55%,
            #210D08 100%
          );
          box-shadow:
            inset 2px 1px 3px rgba(255, 210, 160, 0.22),
            2px 4px 7px rgba(40, 15, 5, 0.2);
          opacity: 0;
          transform: translateY(0) scale(0.7);
          animation-name: chocolateDropFall;
          animation-timing-function: ease-in;
          animation-iteration-count: infinite;
        }

        @keyframes chocolateDropFall {
          0% {
            opacity: 0;
            transform: translateY(0) scale(0.7);
          }

          12% {
            opacity: 1;
            transform: translateY(12px) scale(1);
          }

          75% {
            opacity: 1;
            transform: translateY(95px) scale(0.9);
          }

          100% {
            opacity: 0;
            transform: translateY(145px) scale(0.55);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .chocolate-falling-drop {
            animation: none;
            display: none;
          }
        }
      `}</style>
    </section>
  );
}