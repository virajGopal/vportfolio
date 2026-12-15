import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SKILL_CATEGORIES } from "../data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".skills-header", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
        gsap.from(".skill-track", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".skills-tracks",
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.07] overflow-hidden"
    >
      {/* Interlocking dashed orbital circles inspired by reference Panel 1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-60"
      >
        <div className="relative w-full max-w-5xl h-[420px] flex items-center justify-center">
          <div className="w-[340px] h-[340px] rounded-full border border-dashed border-white/[0.08] -mr-16" />
          <div className="w-[340px] h-[340px] rounded-full border border-dashed border-white/[0.08] hidden sm:block -mr-16" />
          <div className="w-[340px] h-[340px] rounded-full border border-dashed border-white/[0.08] hidden lg:block" />
        </div>
      </div>

      {/* Focused bottom-center electric-blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[720px] h-[280px] spot-light-blue blur-3xl opacity-65"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="skills-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#60A5FA] mb-3">
              02 · TECHNICAL STACK
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-[#F4F7FB]">
              <span className="font-light text-[#93C5FD]/85">Technologies </span>
              <span className="font-medium">explored.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#8A9BB0] max-w-md">
            Languages, frameworks, databases, and developer tools I have worked
            with and continue exploring across projects.
          </p>
        </div>

        {/* Clean Architectural Tracks with Floating Pill Capsules */}
        <div className="skills-tracks divide-y divide-white/[0.07]">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div
              key={category.id}
              className="skill-track py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center"
            >
              <div className="lg:col-span-4 flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#60A5FA]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-medium text-[#F4F7FB]">
                    {category.title}
                  </h3>
                  <p className="text-xs font-mono text-[#8A9BB0]">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                {category.items.map((tech) => (
                  <span
                    key={tech}
                    className="float-pill inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium text-[#F4F7FB] hover:border-[#93C5FD]/45 transition-[border-color,transform] duration-200 hover:-translate-y-0.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#93C5FD] shadow-[0_0_8px_rgba(147,197,253,0.7)]" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
