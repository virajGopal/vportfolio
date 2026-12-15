import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Compass, GraduationCap } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.07] overflow-hidden"
    >
      {/* Subtle dashed circle behind editorial heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-8 w-72 h-72 rounded-full border border-dashed border-white/[0.07]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header with Weight Contrast */}
        <div className="about-reveal mb-14 sm:mb-18">
          <p className="font-mono text-xs tracking-[0.18em] text-[#60A5FA] mb-3">
            01 · INTRODUCTION
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-[#F4F7FB]">
            <span className="font-light text-[#93C5FD]/85">A little </span>
            <span className="font-medium">about me.</span>
          </h2>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Narrative */}
          <div className="lg:col-span-7 space-y-6">
            {PERSONAL_INFO.introParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`about-reveal leading-relaxed ${
                  idx === 0
                    ? "text-xl sm:text-2xl text-[#F4F7FB] font-normal tracking-[-0.015em]"
                    : "text-base sm:text-lg text-[#8A9BB0]"
                }`}
              >
                {paragraph}
              </p>
            ))}

            {/* Clean Metadata Strip */}
            <div className="about-reveal pt-6 mt-8 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#60A5FA] mb-1">
                  Location
                </span>
                <span className="text-sm text-[#F4F7FB] font-medium">
                  {PERSONAL_INFO.location}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#60A5FA] mb-1">
                  Stage
                </span>
                <span className="text-sm text-[#F4F7FB] font-medium">
                  {PERSONAL_INFO.experience} · Aspiring Developer
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#60A5FA] mb-1">
                  Primary Focus
                </span>
                <span className="text-sm text-[#F4F7FB] font-medium">
                  Web &amp; Software Development
                </span>
              </div>
            </div>
          </div>

          {/* Right: Selective Staggered Floating Glass Cards over Electric-Blue Spotlight */}
          <div className="lg:col-span-5 relative py-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 spot-light-blue blur-2xl opacity-75"
            />

            <div className="relative z-10 space-y-5">
              <div className="about-reveal float-card float-card-interactive p-6 rounded-2xl sm:mr-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="w-9 h-9 rounded-xl bg-[#3B82F6]/20 border border-[#93C5FD]/25 flex items-center justify-center text-[#93C5FD]">
                    <GraduationCap className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] text-[#60A5FA]">
                    01 · ACADEMIC
                  </span>
                </div>
                <h3 className="font-display text-lg font-medium text-[#F4F7FB] mb-1.5">
                  Computer Engineering
                </h3>
                <p className="text-sm text-[#8A9BB0] leading-relaxed">
                  Diploma in Computer Engineering at{" "}
                  <span className="text-[#F4F7FB]">
                    Sahyadri Polytechnic Sawarde
                  </span>
                  , building core systems and database fundamentals.
                </p>
              </div>

              <div className="about-reveal float-card float-card-interactive p-6 rounded-2xl sm:ml-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="w-9 h-9 rounded-xl bg-[#3B82F6]/20 border border-[#93C5FD]/25 flex items-center justify-center text-[#93C5FD]">
                    <Compass className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] text-[#60A5FA]">
                    02 · FOCUS
                  </span>
                </div>
                <h3 className="font-display text-lg font-medium text-[#F4F7FB] mb-1.5">
                  Full-Stack &amp; Databases
                </h3>
                <p className="text-sm text-[#8A9BB0] leading-relaxed">
                  Exploring React, Next.js, Node.js, MySQL, and containerized
                  workflows to turn ideas into practical software.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
