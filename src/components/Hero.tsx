import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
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
        tl.from(".hero-stagger", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          clearProps: "transform",
        }).from(
          ".hero-visual",
          {
            scale: 0.96,
            opacity: 0,
            duration: 0.7,
            clearProps: "transform",
          },
          "-=0.45"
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
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status + Location Bar */}
            <div className="hero-stagger flex flex-wrap items-center gap-3 mb-7">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#B8D0DE]/22 bg-[#354B60]/30 backdrop-blur-md text-xs text-[#F0F5F7]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.85)]" />
                </span>
                {PERSONAL_INFO.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#B8D0DE]/75">
                <MapPin className="w-3.5 h-3.5 text-[#7394AC]" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Required Small Label */}
            <p className="hero-stagger font-mono text-xs tracking-[0.18em] text-[#7394AC] mb-4">
              {PERSONAL_INFO.heroLabel}
            </p>

            {/* Main Heading */}
            <h1 className="hero-stagger font-display text-[2.65rem] sm:text-[3.85rem] lg:text-[4.65rem] font-medium tracking-[-0.035em] leading-[1.0] text-[#F0F5F7] mb-6">
              {PERSONAL_INFO.heroHeading.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>

            {/* Identity Block */}
            <div className="hero-stagger flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 mb-4">
              <span className="font-display text-xl sm:text-2xl font-medium text-[#F0F5F7]">
                {PERSONAL_INFO.fullName}
              </span>
              <span className="hidden sm:inline text-[#7394AC]/60">/</span>
              <span className="text-sm sm:text-base text-[#B8D0DE]/80">
                {PERSONAL_INFO.subtitle}
              </span>
            </div>

            {/* Description */}
            <p className="hero-stagger text-base sm:text-lg text-[#F0F5F7]/70 max-w-xl leading-relaxed mb-9">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Primary Actions */}
            <div className="hero-stagger flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F0F5F7] text-[#101820] text-sm font-medium hover:bg-white cursor-pointer tactile-btn shadow-[0_8px_24px_rgba(16,24,32,0.35)]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <ConnectFlightPill />
            </div>
          </div>

          {/* 3D Interactive Sculpture Column */}
          <div className="hero-visual lg:col-span-5 relative">
            <div className="glass-panel relative rounded-3xl overflow-hidden">
              <HeroScene />
              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#B8D0DE]/70">
                <span>INTERACTIVE 3D FIELD</span>
                <span className="text-[#F0F5F7]/85">WEBGL · POINTER</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="hero-stagger mt-12 lg:mt-16 pt-6 border-t border-[#B8D0DE]/12 flex items-center justify-between text-xs font-mono text-[#B8D0DE]/65">
          <span>SCROLL TO EXPLORE</span>
          <button
            type="button"
            onClick={() => scrollTo("about")}
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 text-[#B8D0DE]/75 hover:text-[#F0F5F7] cursor-pointer tactile-btn"
          >
            <span>01 / ABOUT</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
