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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-[#B8D0DE]/12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="about-reveal mb-14 sm:mb-18">
          <p className="font-mono text-xs tracking-[0.18em] text-[#7394AC] mb-3">
            01 · INTRODUCTION
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F0F5F7]">
            A little about me.
          </h2>
        </div>

        {/* Editorial Open Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Narrative */}
          <div className="lg:col-span-7 space-y-6">
            {PERSONAL_INFO.introParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`about-reveal leading-relaxed ${
                  idx === 0
                    ? "text-xl sm:text-2xl text-[#F0F5F7] font-normal tracking-[-0.015em]"
                    : "text-base sm:text-lg text-[#F0F5F7]/70"
                }`}
              >
                {paragraph}
              </p>
            ))}

            {/* Quick Identity Strip */}
            <div className="about-reveal pt-6 mt-8 border-t border-[#B8D0DE]/15 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#7394AC] mb-1">
                  Location
                </span>
                <span className="text-sm text-[#F0F5F7] font-medium">
                  {PERSONAL_INFO.location}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#7394AC] mb-1">
                  Stage
                </span>
                <span className="text-sm text-[#F0F5F7] font-medium">
                  {PERSONAL_INFO.experience} · Aspiring Developer
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#7394AC] mb-1">
                  Primary Focus
                </span>
                <span className="text-sm text-[#F0F5F7] font-medium">
                  Web &amp; Software Development
                </span>
              </div>
            </div>
          </div>

          {/* Right: Open Editorial Rows with Subtle Dividers + One Selective Glass Callout */}
          <div className="lg:col-span-5 space-y-6">
            <div className="about-reveal pb-6 border-b border-[#B8D0DE]/12">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-4 h-4 text-[#B8D0DE]" />
                  <h3 className="font-display text-base font-medium text-[#F0F5F7]">
                    Education Foundation
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#7394AC]">01</span>
              </div>
              <p className="text-sm text-[#F0F5F7]/70 leading-relaxed pl-7">
                Pursuing a Diploma in Computer Engineering at{" "}
                <span className="text-[#F0F5F7]">
                  Sahyadri Polytechnic Sawarde
                </span>
                , building core fundamentals in programming, systems, and
                databases.
              </p>
            </div>

            <div className="about-reveal pb-6 border-b border-[#B8D0DE]/12">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3">
                  <Layers className="w-4 h-4 text-[#B8D0DE]" />
                  <h3 className="font-display text-base font-medium text-[#F0F5F7]">
                    Development Interests
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#7394AC]">02</span>
              </div>
              <p className="text-sm text-[#F0F5F7]/70 leading-relaxed pl-7">
                Focused on full-stack web development, structured database
                management, and practical cross-platform application workflows.
              </p>
            </div>

            <div className="about-reveal pb-6 border-b border-[#B8D0DE]/12">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3">
                  <Compass className="w-4 h-4 text-[#B8D0DE]" />
                  <h3 className="font-display text-base font-medium text-[#F0F5F7]">
                    Current Learning Journey
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#7394AC]">03</span>
              </div>
              <p className="text-sm text-[#F0F5F7]/70 leading-relaxed pl-7">
                Experimenting with modern React and Next.js interfaces, Dockerized
                backend services, and AI-assisted application concepts.
              </p>
            </div>

            <div className="about-reveal glass-panel px-5 py-4 rounded-xl flex items-center gap-3 text-xs font-mono text-[#B8D0DE]">
              <Database className="w-4 h-4 text-[#B8D0DE] shrink-0" />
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
