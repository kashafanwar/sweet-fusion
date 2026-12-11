import { useEffect, useRef, useState } from "react";

const frameFiles = import.meta.glob(
  "../assets/frames/*_nobg.png",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const frames = Object.entries(frameFiles)
  .sort(([a], [b]) => {
    const numA = Number(a.match(/frame_(\d+)/)?.[1] ?? 0);
    const numB = Number(b.match(/frame_(\d+)/)?.[1] ?? 0);
    return numA - numB;
  })
  .map(([, url]) => url);

const TOTAL_FRAMES = frames.length;

const clamp = (value, min = 0, max = 1) =>
  Math.min(Math.max(value, min), max);

const ease = (value) => {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
};

export default function Cakeanimation() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);

  const progressRef = useRef(0);

  // LOAD CAKE FRAMES
  useEffect(() => {
    if (!TOTAL_FRAMES) {
      setError("Cake frames not found. Check your frames folder.");
      return;
    }

    const images = [];
    let completed = 0;
    let cancelled = false;

    frames.forEach((src, index) => {
      const img = new Image();

      images[index] = img;

      img.onload = () => {
        if (cancelled) return;

        completed++;

        if (completed === TOTAL_FRAMES) {
          setLoaded(true);
        }
      };

      img.onerror = () => {
        if (cancelled) return;
        setError("Some cake frames could not be loaded.");
      };

      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // SCROLL PROGRESS
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ticking = false;

    const updateProgress = () => {
      const rect = section.getBoundingClientRect();

      const distance = section.offsetHeight - window.innerHeight;

      const value = clamp(
        -rect.top / Math.max(distance, 1)
      );

      progressRef.current = value;
      setProgress(value);

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    updateProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // DRAW CAKE ON CANVAS
  useEffect(() => {
    if (!loaded || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationId;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const p = progressRef.current;

      ctx.clearRect(0, 0, width, height);

      // 0% - 58%: CAKE ASSEMBLY
      const assemblyProgress = clamp(p / 0.58);

      const frameIndex = Math.min(
        Math.floor(assemblyProgress * (TOTAL_FRAMES - 1)),
        TOTAL_FRAMES - 1
      );

      const img = frameIndex >= 0 ? imageFrames[frameIndex] : null;

      if (img && img.complete && img.naturalWidth > 0) {
        const ratio = img.naturalWidth / img.naturalHeight;

        const mobile = width < 768;

        const baseWidth = mobile
          ? width * 0.88
          : width * 0.62;

        const baseHeight = height * 0.76;

        let drawW = baseWidth;
        let drawH = drawW / ratio;

        if (drawH > baseHeight) {
          drawH = baseHeight;
          drawW = drawH * ratio;
        }

        // 58% - 100%: ZOOM
        const zoomProgress = ease(
          (p - 0.42) / 0.58
        );

        const zoom = 1 + zoomProgress * 0.65;

        drawW *= zoom;
        drawH *= zoom;

        // MOVE CAKE TO RIGHT SIDE
        const moveProgress = ease(
          (p - 0.58) / 0.22
        );

        const startX = width * 0.5;
        const endX = mobile ? width * 0.5 : width * 0.73;

        const cakeX =
          startX + (endX - startX) * moveProgress;

        const cakeY = height * 0.51;

        ctx.save();

        ctx.translate(cakeX, cakeY);

        ctx.shadowColor = "rgba(0,0,0,0.35)";
        ctx.shadowBlur = 35;
        ctx.shadowOffsetY = 20;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        ctx.drawImage(
          img,
          -drawW / 2,
          -drawH / 2,
          drawW,
          drawH
        );

        ctx.restore();
      }

      animationId = requestAnimationFrame(draw);
    };

    // Images loaded from the frame array
    const imageFrames = frames.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    // Wait until canvas images are ready
    Promise.all(
      imageFrames.map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete && img.naturalWidth > 0) {
              resolve();
            } else {
              img.onload = resolve;
              img.onerror = resolve;
            }
          })
      )
    ).then(() => {
      resize();
      draw();
    });

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [loaded]);

  const textProgress = ease(
    (progress - 0.66) / 0.18
  );

  const exploreCollection = () => {
    document.getElementById("categories")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="cake-section"
      className="relative h-[280vh] w-full bg-[#160906]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#160906]">

        {/* BACKGROUND */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#48251a_0%,_#24100b_48%,_#100604_100%)]" />

        {/* SOFT LIGHT */}
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[130px]" />

        

        {/* CAKE CANVAS */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-10 h-full w-full"
        />

        
        {/* LEFT TEXT */}
<div
  className="absolute z-30 w-[80%] md:w-[38%]"
  style={{
    left: "9%",
    top: "calc(50% + 40px)",
    opacity: textProgress,
    transform: `translateY(calc(-50% + ${(1 - textProgress) * 30}px))`,
    pointerEvents: textProgress > 0.8 ? "auto" : "none",
  }}
>
  <p className="mb-4 text-[8px] tracking-[5px] text-amber-300 uppercase md:text-xs">
    A little piece of heaven
  </p>

  <h1 className="font-serif text-4xl leading-[1.05] text-[#fff2df] sm:text-5xl lg:text-6xl xl:text-7xl">
    Every Bite
    <br />
    Tells a
    <br />
    <span className="italic text-amber-300">
      Sweet Story.
    </span>
  </h1>

  <p className="mt-4 max-w-md text-[3px] leading-7 text-[#e8cfc0]/80 md:text-base">
    Discover handcrafted cakes, rich chocolate creations
    and delightful treats made to turn your special
    moments into beautiful memories.
  </p>

  <button
    onClick={exploreCollection}
    className="group mt-5 inline-flex items-center gap-3 rounded-full border border-amber-300/50 bg-[#fff0c5] px-4 py-2 text-xs font-semibold tracking-[2px] text-[#2b130b] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-300 md:px-9 md:py-5"
  >
    EXPLORE COLLECTION

    <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
      →
    </span>
  </button>
</div>

        {/* BOTTOM SCROLL INDICATOR */}
        <div
          className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-center transition-opacity"
          style={{
            opacity: 1 - textProgress,
          }}
        >
          <p className="text-[9px] tracking-[4px] text-amber-100/50 uppercase">
            Scroll to discover
          </p>

          <div className="mx-auto mt-3 h-8 w-px animate-pulse bg-amber-300/60" />
        </div>

        {/* LOADING */}
        {!loaded && !error && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#160906]">
            <h2 className="font-serif text-3xl tracking-[5px] text-amber-100">
              SWEET FUSION
            </h2>

            <p className="mt-4 text-xs tracking-[4px] text-amber-300/60">
              PREPARING SOMETHING SWEET...
            </p>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#160906] px-6 text-center text-red-300">
            {error}
          </div>
        )}

      </div>
    </section>
  );
}