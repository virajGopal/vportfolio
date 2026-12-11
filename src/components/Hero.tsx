import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";
import { HeroScene } from "./HeroScene";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-stagger", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          clearProps: "transform",
        }).from(
          ".hero-visual",
          {
            scale: 0.94,
            opacity: 0,
            duration: 0.95,
            clearProps: "transform",
          },
          "-=0.6"
        );
      });
    },
    { scope: heroRef }
  );

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-architectural-grid"
    >
      {/* Top vignette fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09090B]/40 via-transparent to-[#09090B]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status + Location Bar */}
            <div className="hero-stagger flex flex-wrap items-center gap-3 mb-7">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.1] bg-white/[0.03] text-xs text-[#F5F5F5]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-65" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                {PERSONAL_INFO.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#92929A]">
                <MapPin className="w-3.5 h-3.5 text-[#A78BFA]" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Required Small Label */}
            <p className="hero-stagger font-mono text-xs tracking-[0.18em] text-[#A78BFA] mb-4">
              {PERSONAL_INFO.heroLabel}
            </p>

            {/* Main Heading */}
            <h1 className="hero-stagger font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.03] text-[#F5F5F5] mb-6">
              {PERSONAL_INFO.heroHeading.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>

            {/* Identity Block */}
            <div className="hero-stagger flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 mb-4">
              <span className="font-display text-xl sm:text-2xl font-medium text-[#F5F5F5]">
                {PERSONAL_INFO.fullName}
              </span>
              <span className="hidden sm:inline text-[#5E5E68]">/</span>
              <span className="text-sm sm:text-base text-[#92929A]">
                {PERSONAL_INFO.subtitle}
              </span>
            </div>

            {/* Description */}
            <p className="hero-stagger text-base sm:text-lg text-[#92929A] max-w-xl leading-relaxed mb-9">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Primary Actions */}
            <div className="hero-stagger flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F5F5F5] text-[#09090B] text-sm font-medium hover:bg-white cursor-pointer tactile-btn"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/[0.14] bg-white/[0.03] text-[#F5F5F5] text-sm font-medium hover:bg-white/[0.08] hover:border-white/[0.24] cursor-pointer tactile-btn"
              >
                <span>Let&apos;s Connect</span>
              </button>
            </div>
          </div>

          {/* 3D Interactive Sculpture Column */}
          <div className="hero-visual lg:col-span-5 relative">
            <HeroScene />
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="hero-stagger mt-12 lg:mt-16 pt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#92929A]">
          <span>SCROLL TO EXPLORE</span>
          <button
            type="button"
            onClick={() => scrollTo("about")}
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 text-[#92929A] hover:text-[#F5F5F5] cursor-pointer tactile-btn"
          >
            <span>01 / ABOUT</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
