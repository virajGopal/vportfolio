import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_TIMELINE } from "../data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".edu-header", {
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

        gsap.from(".edu-node", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".edu-orbit-grid",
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
      id="education"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.07] overflow-hidden"
    >
      {/* Bottom ambient electric-blue stage light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[680px] h-[260px] spot-light-blue blur-3xl opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Centered Editorial Header matching Panel 1 */}
        <div className="edu-header text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <p className="font-mono text-xs tracking-[0.18em] text-[#60A5FA] mb-3">
            04 · ACADEMIC FOUNDATION
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-[#F4F7FB] mb-4">
            <span className="font-light text-[#93C5FD]/85">Education </span>
            <span className="font-medium">Roadmap.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#8A9BB0] leading-relaxed">
            Academic milestones shaping my foundation in computer engineering,
            logical problem-solving, and software development.
          </p>
        </div>

        {/* Orbital Dashed Circles + Floating Milestone Pills */}
        <div className="edu-orbit-grid relative grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
          {EDUCATION_TIMELINE.map((item, idx) => (
            <div
              key={item.id}
              className="edu-node relative flex flex-col items-center text-center py-10 px-6"
            >
              {/* Dashed Orbital Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 m-auto w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] rounded-full border border-dashed border-white/[0.1]"
              />

              <div className="relative z-10 flex flex-col items-center max-w-sm">
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#8A9BB0] mb-4">
                  {idx === 0 ? "STAGE 01 · DIPLOMA" : "STAGE 02 · SCHOOLING"}
                </span>

                {/* Floating Milestone Pill */}
                <div className="float-pill inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-5">
                  <span className="w-2 h-2 rounded-full bg-[#F4F7FB] shadow-[0_0_10px_rgba(147,197,253,0.85)]" />
                  <span className="text-xs font-medium text-[#F4F7FB]">
                    {item.qualification}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-medium text-[#F4F7FB] mb-2">
                  {item.institution}
                </h3>

                {item.location && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#60A5FA] mb-3">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <MapPin className="w-3 h-3" />
                    <span>{item.location}</span>
                  </span>
                )}

                <p className="text-sm text-[#8A9BB0] leading-relaxed">
                  {item.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
