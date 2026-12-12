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
        gsap.from(".timeline-line-fill", {
          scaleY: 0,
          transformOrigin: "top center",
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".education-timeline",
            start: "top 80%",
            once: true,
          },
        });

        gsap.from(".edu-item", {
          x: -20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.16,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".education-timeline",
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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-[#B8D0DE]/12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Header */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.18em] text-[#7394AC] mb-3">
              04 · ACADEMIC FOUNDATION
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F0F5F7] mb-4">
              Education.
            </h2>
            <p className="text-base text-[#F0F5F7]/70 leading-relaxed max-w-md">
              Academic milestones shaping my foundation in computer
              engineering, logical problem-solving, and software development.
            </p>
          </div>

          {/* Right Open Editorial Timeline */}
          <div className="education-timeline lg:col-span-7 relative pl-8 sm:pl-10">
            {/* Base track */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 top-2 bottom-2 w-px bg-[#B8D0DE]/15"
            />
            {/* Animated fill */}
            <div
              aria-hidden="true"
              className="timeline-line-fill absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-[#B8D0DE] via-[#7394AC]/60 to-transparent"
            />

            <div className="space-y-10">
              {EDUCATION_TIMELINE.map((item, idx) => (
                <div
                  key={item.id}
                  className="edu-item relative pb-8 border-b border-[#B8D0DE]/12 last:border-b-0 last:pb-0"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[2.15rem] sm:-left-[2.65rem] top-1.5 w-3 h-3 rounded-full border-2 border-[#101820] ${
                      idx === 0
                        ? "bg-[#B8D0DE]"
                        : "bg-[#7394AC]/60"
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#7394AC]">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {idx === 0 ? "Technical Diploma" : "Foundational Schooling"}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#B8D0DE]/65">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[#F0F5F7]">
                    {item.qualification}
                  </h3>
                  <p className="text-sm sm:text-base text-[#B8D0DE] font-medium mt-1">
                    {item.institution}
                  </p>
                  <p className="text-sm text-[#F0F5F7]/70 leading-relaxed mt-3">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
