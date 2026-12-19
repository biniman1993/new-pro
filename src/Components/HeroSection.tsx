import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Laptop,
  Server,
  Wifi,
  Tv,
  Cpu,
  Presentation,
  ChevronRight,
} from "lucide-react";
import hero1 from "../assets/hero/h1.webp";
import hero2 from "../assets/hero/lsptop (2).webp";
import hero3 from "../assets/hero/cisco.webp";
import hero4 from "../assets/hero/disp.webp";
import hero5 from "../assets/hero/tv.webp";
import hero6 from "../assets/hero/server1.webp";
import { useNavigate } from "react-router-dom";

interface SlideContent {
  title: string;
  description: string;
  icon: React.ReactNode;
  route: string;
}

// PERFORMANCE: Static data lives outside the component
const slides: SlideContent[] = [
  {
    title: "Technology That Drives Business Forward",
    description:
      "One supplier for computers, networking, printing and displays, serving businesses, schools and institutions across Ethiopia.",
    icon: <Cpu className="w-8 h-8" />,
    route: "/Catalog/BusinessDesktop",
  },
  {
    title: "Reliable Laptops for Work, Study and Business",
    description:
      "From everyday office tasks to university life and demanding professional workloads, find the right laptop for every user.",
    icon: <Laptop className="w-8 h-8" />,
    route: "/Catalog/BusinessLaptop",
  },
  {
    title: "Reliable Networks That Keep Your Business Connected",
    description:
      "Routers, switches and wireless equipment for fast, stable connectivity across offices, campuses and branches.",
    icon: <Wifi className="w-8 h-8" />,
    route: "/Catalog/CommercialNetworking",
  },
  {
    title: "Displays for Classrooms and Meeting Rooms",
    description:
      "Interactive screens that make teaching sharper and meetings more collaborative.",
    icon: <Tv className="w-8 h-8" />,
    route: "/Catalog/AdvertisingDisplay",
  },
  {
    title: "Large-Format Screens for Modern Workspaces",
    description:
      "Crisp 4K displays for presentations, reception areas and control rooms that leave a strong impression.",
    icon: <Presentation className="w-8 h-8" />,
    route: "/Catalog/Modern4KTVs",
  },
  {
    title: "Powerful Servers and Storage for Growing Businesses",
    description:
      "Plan server, storage and data center infrastructure around your workload today and your growth tomorrow.",
    icon: <Server className="w-8 h-8" />,
    route: "/Catalog/ApplicationServers",
  },
];

const productImages = [hero1, hero2, hero3, hero4, hero5, hero6];

const SLIDE_DURATION = 5000;
const EASE = [0.25, 0.1, 0.25, 1] as const;

// Longest texts reserve space so the layout never jumps between slides
const longestTitle = slides.reduce(
  (a, s) => (s.title.length > a.length ? s.title : a),
  "",
);
const longestDescription = slides.reduce(
  (a, s) => (s.description.length > a.length ? s.description : a),
  "",
);

/* -------------------------------------------------------------------------- */
/*  Light particle network (canvas, ~30fps, pauses when hidden)               */
/* -------------------------------------------------------------------------- */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
}

const ParticleNetwork = ({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const build = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      sizeRef.current = { w: rect.width, h: rect.height, dpr };
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      const count = Math.max(
        14,
        Math.min(36, Math.floor((rect.width * rect.height) / 30000)),
      );
      particlesRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.4 + 0.8,
        accent: Math.random() < 0.2,
      }));
    };

    build();
    let t: number | undefined;
    const onResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(build, 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const LINK = 120;

    const draw = (move: boolean) => {
      const { w, h, dpr } = sizeRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const ps = particlesRef.current;

      if (move) {
        for (const p of ps) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = w + 10;
          else if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10;
          else if (p.y > h + 10) p.y = -10;
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const dx = ps[i].x - ps[j].x;
          const dy = ps[i].y - ps[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const a = (1 - Math.sqrt(d2) / LINK) * 0.2;
            ctx.strokeStyle = `rgba(42, 93, 165, ${a})`;
            ctx.beginPath();
            ctx.moveTo(ps[i].x, ps[i].y);
            ctx.lineTo(ps[j].x, ps[j].y);
            ctx.stroke();
          }
        }
      }

      for (const p of ps) {
        ctx.fillStyle = p.accent
          ? "rgba(255, 123, 22, 0.65)"
          : "rgba(42, 93, 165, 0.5)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reducedMotion) {
      draw(false);
      return;
    }
    if (!active) return;

    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || now - last < 33) return; // ~30fps
      last = now;
      draw(true);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
    />
  );
};

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);
    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  // PERFORMANCE: Preload images to prevent white flicker
  useEffect(() => {
    productImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Intersection Observer for performance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const handleSlideClick = useCallback(
    (idx: number) => {
      if (idx === currentSlide) return;
      setCurrentSlide(idx);
    },
    [currentSlide],
  );

  const goToRoute = () => {
    navigate(slides[currentSlide].route);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const autoplayRunning = isInView && !prefersReducedMotion;
  const dur = (s: number) => (prefersReducedMotion ? 0 : s);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden hero-gradient-bg flex items-center"
      role="region"
      aria-label="Featured products"
      aria-roledescription="carousel"
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Background (kept light: gradients + one canvas) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="hero-bg-glow" />
        <div
          className="absolute inset-0 opacity-[0.05] hero-grid"
          style={{
            backgroundImage: `linear-gradient(to right, #2a5da5 1px, transparent 1px), linear-gradient(to bottom, #2a5da5 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <ParticleNetwork
          active={isInView && !prefersReducedMotion}
          reducedMotion={prefersReducedMotion}
        />
      </div>

      <style>{`
        .hero-gradient-bg {
          background: linear-gradient(135deg,
            hsl(210 40% 98%) 0%,
            hsl(214 60% 96%) 50%,
            hsl(30 80% 96%) 100%
          );
        }

        .hero-bg-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(600px circle at 12% 18%, rgba(42, 93, 165, 0.10), transparent 70%),
            radial-gradient(700px circle at 88% 85%, rgba(255, 123, 22, 0.10), transparent 70%);
        }

        .hero-grid {
          -webkit-mask-image: radial-gradient(ellipse at center, #000 20%, transparent 75%);
                  mask-image: radial-gradient(ellipse at center, #000 20%, transparent 75%);
        }

        .hero-text-gradient {
          background: linear-gradient(135deg, #2a5da5 10%, #3b78ce 25%, #e27222 55%, #eb843f 75%, #12428B 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          padding-bottom: 0.08em;
        }

        .hero-glass-card {
          background: hsla(0, 0%, 100%, 0.8);
          -webkit-backdrop-filter: blur(12px);
          backdrop-filter: blur(12px);
          border: 1px solid hsla(0, 0%, 100%, 0.6);
          box-shadow: 0 8px 24px 0 hsla(234, 59%, 33%, 0.08);
        }

        .hero-badge-dot {
          background-color: hsl(142 71% 45%);
          box-shadow: 0 0 0 4px hsla(142, 71%, 45%, 0.18);
        }

        .hero-product-glow {
          background: radial-gradient(closest-side, rgba(42, 93, 165, 0.16), rgba(255, 123, 22, 0.08) 60%, transparent 100%);
        }
        .hero-product-shadow {
          background: radial-gradient(closest-side, rgba(18, 66, 139, 0.22), transparent 100%);
        }

        .hero-float { animation: heroFloat 7s ease-in-out infinite; will-change: transform; }

        .hero-progress-fill {
          transform-origin: left center;
          animation: heroProgress ${SLIDE_DURATION}ms linear forwards;
        }

        .hero-focus:focus-visible {
          outline: 2px solid #ff7b16;
          outline-offset: 3px;
        }

        @keyframes heroFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -8px, 0); }
        }
        @keyframes heroProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-float { animation: none !important; }
          .hero-progress-fill { animation: none !important; transform: scaleX(1); }
        }
      `}</style>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* ------------------------------ Text column ------------------------------ */}
          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Badge (desktop) */}
            <div className="hidden lg:inline-flex items-center gap-2 px-4 py-2 mb-8 hero-glass-card rounded-full">
              <span className="w-3 h-3 rounded-full hero-badge-dot" />
              <span className="text-sm text-[#2a5da5] font-semibold">
                Authorized Technology Distributor
              </span>
            </div>

            {/* Title + description */}
            <div aria-live="polite" className="w-full">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-[725] [font-family:Outfit,sans-serif] leading-[1.2]">
                <span className="grid">
                  <span
                    aria-hidden="true"
                    className="invisible col-start-1 row-start-1 select-none"
                  >
                    {longestTitle}
                  </span>
                  <span className="col-start-1 row-start-1">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={`title-${currentSlide}`}
                        className="block"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: dur(0.55), ease: EASE }}
                      >
                        <span className="hero-text-gradient">
                          {slides[currentSlide].title}
                        </span>
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>
              </h1>

              <div className="grid max-w-xl mx-auto lg:mx-0 mt-5 sm:mt-6">
                <p
                  aria-hidden="true"
                  className="invisible col-start-1 row-start-1 select-none text-base sm:text-lg leading-relaxed"
                >
                  {longestDescription}
                </p>
                <div className="col-start-1 row-start-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={`description-${currentSlide}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{
                        duration: dur(0.5),
                        ease: EASE,
                      }}
                      className="text-base sm:text-lg text-muted-foreground leading-relaxed"
                    >
                      {slides[currentSlide].description}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-8 sm:mt-10">
              <button
                onClick={goToRoute}
                className="hero-focus group relative px-8 py-3 border-2 border-[#2a5da5] text-[#2a5da5] font-bold rounded-full overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#2a5da5] to-[#143057] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></span>
                <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center justify-center gap-2">
                  Explore Products
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>

              <button
                onClick={() => navigate("/contact")}
                className="hero-focus flex items-center justify-center px-8 py-3 font-semibold text-[#2a5da5] transition-colors duration-300 border-2 border-[#12428B] hover:border-[#F97316] hover:text-[#F97316] hover:bg-[rgba(249,115,22,0.05)] rounded-full"
              >
                Request a Quote
              </button>
            </div>

            {/* Slide indicators with progress */}
            <div className="flex items-center gap-2 mt-8 sm:mt-10">
              {slides.map((_, idx) => {
                const active = idx === currentSlide;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSlideClick(idx)}
                    className={`hero-focus relative overflow-hidden rounded-full transition-all duration-500 ${
                      active
                        ? "w-10 h-2.5 bg-[#2a5da5]/20"
                        : "w-2.5 h-2.5 bg-[#7e9dc9] hover:bg-[#2a5da5]"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={active ? "true" : undefined}
                  >
                    {active && (
                      <span
                        key={`progress-${currentSlide}`}
                        className="hero-progress-fill absolute inset-0 rounded-full bg-gradient-to-r from-[#2a5da5] to-[#ff7b16]"
                        style={{
                          animationPlayState:
                            autoplayRunning && !isPaused ? "running" : "paused",
                        }}
                        onAnimationEnd={() => {
                          if (autoplayRunning) handleNextSlide();
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ------------------------------ Image column ------------------------------ */}
          <div className="order-1 lg:order-2 flex flex-col items-center">
            {/* Badge (mobile / tablet) */}
            <div className="lg:hidden inline-flex items-center gap-2 px-4 py-2 mb-8 hero-glass-card rounded-full">
              <span className="w-3 h-3 rounded-full hero-badge-dot" />
              <span className="text-sm text-foreground/80 font-bold">
                Authorized Technology Distributor
              </span>
            </div>

            <div className="relative w-full max-w-[340px] sm:max-w-[460px] md:max-w-[520px] lg:max-w-none xl:max-w-[620px] aspect-[5/4]">
              {/* Soft glow + ground shadow (plain gradients, no blur filters) */}
              <div
                aria-hidden="true"
                className="hero-product-glow absolute inset-[-6%]"
              />
              <div
                aria-hidden="true"
                className="hero-product-shadow absolute left-[18%] right-[18%] bottom-[2%] h-[8%]"
              />

              {/* Product image: smooth crossfade */}
              <div className="hero-float absolute inset-0">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={`image-${currentSlide}`}
                    src={productImages[currentSlide]}
                    alt={slides[currentSlide].title}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: dur(0.7), ease: EASE }}
                    className="absolute inset-0 w-full h-full object-contain"
                  />
                </AnimatePresence>
              </div>

              {/* Category icon chip */}
              <div className="absolute top-[2%] right-[2%]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`chip-${currentSlide}`}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: dur(0.35), ease: EASE }}
                    className="hero-glass-card rounded-2xl p-2.5 sm:p-3 text-[#2a5da5] [&_svg]:w-6 [&_svg]:h-6 sm:[&_svg]:w-7 sm:[&_svg]:h-7"
                    aria-hidden="true"
                  >
                    {slides[currentSlide].icon}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
