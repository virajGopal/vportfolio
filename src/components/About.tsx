import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Compass, Database, GraduationCap, Layers } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="about-reveal mb-14 sm:mb-18">
          <p className="font-mono text-xs tracking-[0.18em] text-[#A78BFA] mb-3">
            01 · INTRODUCTION
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
            A little about me.
          </h2>
        </div>

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Narrative */}
          <div className="lg:col-span-7 space-y-6">
            {PERSONAL_INFO.introParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`about-reveal leading-relaxed ${
                  idx === 0
                    ? "text-xl sm:text-2xl text-[#F5F5F5] font-normal tracking-[-0.015em]"
                    : "text-base sm:text-lg text-[#92929A]"
                }`}
              >
                {paragraph}
              </p>
            ))}

            {/* Quick Identity Strip */}
            <div className="about-reveal pt-6 mt-8 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5E5E68] mb-1">
                  Location
                </span>
                <span className="text-sm text-[#F5F5F5] font-medium">
                  {PERSONAL_INFO.location}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5E5E68] mb-1">
                  Stage
                </span>
                <span className="text-sm text-[#F5F5F5] font-medium">
                  {PERSONAL_INFO.experience} · Aspiring Developer
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5E5E68] mb-1">
                  Primary Focus
                </span>
                <span className="text-sm text-[#F5F5F5] font-medium">
                  Web &amp; Software Development
                </span>
              </div>
            </div>
          </div>

          {/* Right: Structured Editorial Panels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="about-reveal p-6 rounded-2xl border border-white/[0.08] bg-[#111115]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#A78BFA]/10 border border-[#A78BFA]/20 flex items-center justify-center text-[#A78BFA]">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-medium text-[#F5F5F5]">
                    Education Foundation
                  </h3>
                  <p className="text-xs font-mono text-[#92929A]">
                    Computer Engineering
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#92929A] leading-relaxed">
                Pursuing a Diploma in Computer Engineering at{" "}
                <span className="text-[#F5F5F5]">
                  Sahyadri Polytechnic Sawarde
                </span>
                , building core fundamentals in programming, systems, and
                databases.
              </p>
            </div>

            <div className="about-reveal p-6 rounded-2xl border border-white/[0.08] bg-[#111115]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#F5F5F5]">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-medium text-[#F5F5F5]">
                    Development Interests
                  </h3>
                  <p className="text-xs font-mono text-[#92929A]">
                    Web · Database · Software
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#92929A] leading-relaxed">
                Focused on full-stack web development, structured database
                management, and practical cross-platform application workflows.
              </p>
            </div>

            <div className="about-reveal p-6 rounded-2xl border border-white/[0.08] bg-[#111115]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#F5F5F5]">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-medium text-[#F5F5F5]">
                    Current Learning Journey
                  </h3>
                  <p className="text-xs font-mono text-[#92929A]">
                    Continuous Exploration
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#92929A] leading-relaxed">
                Experimenting with modern React and Next.js interfaces, Dockerized
                backend services, and AI-assisted application concepts.
              </p>
            </div>

            <div className="about-reveal px-5 py-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] flex items-center gap-3 text-xs font-mono text-[#92929A]">
              <Database className="w-4 h-4 text-[#A78BFA] shrink-0" />
              <span>
                Bridging clean frontend craft with reliable backend &amp; data
                architecture.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
