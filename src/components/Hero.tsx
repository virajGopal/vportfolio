import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, Layers, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";
import { ConnectFlightPill } from "./ConnectFlightPill";
import { HeroScene } from "./HeroScene";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-lead-line", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          clearProps: "transform",
        })
          .from(
            ".hero-visual",
            {
              scale: 0.96,
              opacity: 0,
              duration: 0.75,
              clearProps: "transform",
            },
            "<0.05"
          )
          .from(
            ".hero-support",
            {
              y: 14,
              opacity: 0,
              duration: 0.55,
              stagger: 0.07,
              clearProps: "transform",
            },
            "-=0.45"
          )
          .from(
            ".hero-float",
            {
              y: 12,
              opacity: 0,
              duration: 0.55,
              stagger: 0.1,
              clearProps: "transform",
            },
            "-=0.3"
          )
          .from(
            ".hero-deco",
            {
              opacity: 0,
              duration: 0.5,
            },
            "-=0.35"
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
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Focused electric-blue stage light behind the 3D composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-8%] -translate-y-1/2 w-[560px] h-[560px] rounded-full spot-light-blue blur-3xl opacity-80"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Location & Label */}
            <div className="hero-deco flex flex-wrap items-center gap-3 mb-5">
              <p className="font-mono text-xs tracking-[0.18em] text-[#60A5FA]">
                {PERSONAL_INFO.heroLabel}
              </p>
              <span className="text-white/20">·</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8A9BB0]">
                <MapPin className="w-3.5 h-3.5 text-[#60A5FA]" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Oversized Editorial Headline with Weight Contrast */}
            <h1 className="font-display text-[2.75rem] sm:text-[4rem] lg:text-[4.85rem] tracking-[-0.04em] leading-[0.98] text-[#F4F7FB] mb-6">
              {PERSONAL_INFO.heroHeading.map((line, i) => (
                <span
                  key={i}
                  className={`hero-lead-line block ${
                    i === 0
                      ? "font-light text-[#93C5FD]/80"
                      : "font-medium text-[#F4F7FB]"
                  }`}
                >
                  {line}
                </span>
              ))}
            </h1>

            {/* Identity Block */}
            <div className="hero-support flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 mb-4">
              <span className="font-display text-xl sm:text-2xl font-medium text-[#F4F7FB]">
                {PERSONAL_INFO.fullName}
              </span>
              <span className="hidden sm:inline text-white/25">/</span>
              <span className="text-sm sm:text-base text-[#8A9BB0]">
                {PERSONAL_INFO.subtitle}
              </span>
            </div>

            {/* Description */}
            <p className="hero-support text-base sm:text-lg text-[#8A9BB0] max-w-xl leading-relaxed mb-9">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Primary Actions */}
            <div className="hero-support flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F4F7FB] text-[#05070B] text-sm font-medium hover:bg-white cursor-pointer btn-primary-glide"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <ConnectFlightPill />
            </div>
          </div>

          {/* Asymmetric 3D Stage + Floating Glass Elements */}
          <div className="hero-visual lg:col-span-5 relative flex items-center justify-center">
            {/* Giant Translucent Background Watermark Typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <span className="font-display text-[4.5rem] sm:text-[6rem] font-semibold tracking-[-0.04em] text-[#60A5FA]/[0.07] whitespace-nowrap">
                DEVELOPER
              </span>
            </div>

            {/* Dashed Orbital Backdrop Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] rounded-full border border-dashed border-white/[0.1]"
            />

            {/* Unboxed 3D WebGL Sculpture */}
            <div className="relative z-10 w-full">
              <HeroScene />
            </div>

            {/* Floating Glass Card: Top-Right Identity Snapshot */}
            <div className="hero-float hidden sm:block absolute top-6 right-0 z-20 float-card rounded-2xl p-4 w-48">
              <div className="flex items-center justify-between mb-2">
                <span className="w-7 h-7 rounded-lg bg-[#3B82F6]/20 border border-[#93C5FD]/25 flex items-center justify-center text-[#93C5FD]">
                  <Layers className="w-3.5 h-3.5" />
                </span>
                <span className="font-mono text-[10px] text-[#8A9BB0]">
                  FRESHER
                </span>
              </div>
              <div className="font-display text-sm font-medium text-[#F4F7FB]">
                Web &amp; Software
              </div>
              <div className="text-[11px] text-[#8A9BB0] mt-0.5">
                3 Featured Projects
              </div>
            </div>

            {/* Floating Glass Pill: Bottom-Left Availability with #22C55E Blinking Dot */}
            <div className="hero-float absolute bottom-4 left-0 sm:-left-4 z-20 float-pill rounded-full px-4 py-2 flex items-center gap-2.5">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.85)]" />
              </span>
              <span className="text-xs font-medium text-[#F4F7FB] whitespace-nowrap">
                {PERSONAL_INFO.availability}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="hero-deco mt-12 lg:mt-16 pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-[#8A9BB0]">
          <span>SCROLL TO EXPLORE</span>
          <button
            type="button"
            onClick={() => scrollTo("about")}
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 text-[#8A9BB0] hover:text-[#F4F7FB] cursor-pointer tactile-btn"
          >
            <span>01 / ABOUT</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
