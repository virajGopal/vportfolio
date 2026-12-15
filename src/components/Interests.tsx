import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Layout,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PROFESSIONAL_INTERESTS } from "../data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const INTEREST_ICONS: Record<string, typeof Code2> = {
  fullstack: Code2,
  uiux: Layout,
  ai: Brain,
  mobile: Smartphone,
  dbms: Database,
  swe: Cpu,
  emerging: Sparkles,
};

export function Interests() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(PROFESSIONAL_INTERESTS[0].id);

  const activeInterest =
    PROFESSIONAL_INTERESTS.find((item) => item.id === activeId) ??
    PROFESSIONAL_INTERESTS[0];
  const ActiveIcon = INTEREST_ICONS[activeInterest.id] || Code2;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".interest-reveal", {
          y: 24,
          opacity: 0,
          duration: 0.7,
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
      id="interests"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="interest-reveal mb-14">
          <p className="font-mono text-xs tracking-[0.18em] text-[#60A5FA] mb-3">
            05 · FOCUS AREAS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-[#F4F7FB]">
            <span className="font-light text-[#93C5FD]/85">Professional </span>
            <span className="font-medium">interests.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Selector List */}
          <div className="interest-reveal lg:col-span-7 flex flex-wrap gap-2.5 content-start">
            {PROFESSIONAL_INTERESTS.map((interest) => {
              const Icon = INTEREST_ICONS[interest.id] || Code2;
              const isSelected = interest.id === activeId;
              return (
                <button
                  key={interest.id}
                  type="button"
                  onClick={() => setActiveId(interest.id)}
                  onMouseEnter={() => setActiveId(interest.id)}
                  className={`inline-flex items-center gap-2.5 px-4 py-3 rounded-full border text-sm font-medium cursor-pointer tactile-btn ${
                    isSelected
                      ? "float-pill border-[#93C5FD]/45 text-[#F4F7FB]"
                      : "border-white/[0.09] bg-white/[0.02] text-[#8A9BB0] hover:text-[#F4F7FB] hover:border-white/[0.2]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isSelected ? "text-[#93C5FD]" : "text-[#60A5FA]"
                    }`}
                  />
                  <span>{interest.title}</span>
                </button>
              );
            })}
          </div>

          {/* Spotlight Detail Panel */}
          <div className="interest-reveal lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 spot-light-blue blur-2xl opacity-65"
            />
            <div className="float-card relative z-10 h-full p-7 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs tracking-wider text-[#60A5FA]">
                    {activeInterest.area.toUpperCase()}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/20 border border-[#93C5FD]/25 flex items-center justify-center text-[#93C5FD]">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-medium text-[#F4F7FB] mb-3">
                  {activeInterest.title}
                </h3>
                <p className="text-sm sm:text-base text-[#8A9BB0] leading-relaxed">
                  {activeInterest.summary}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.08] font-mono text-[11px] text-[#60A5FA] flex items-center justify-between">
                <span>SELECT AN AREA TO EXPLORE</span>
                <span className="text-[#93C5FD]">
                  {PROFESSIONAL_INTERESTS.findIndex((i) => i.id === activeId) +
                    1}{" "}
                  / {PROFESSIONAL_INTERESTS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
