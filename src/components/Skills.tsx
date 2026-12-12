import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  deployment: Cloud,
};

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
        gsap.from(".skill-card", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".skills-grid",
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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-[#B8D0DE]/12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="skills-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#7394AC] mb-3">
              02 · TECHNICAL STACK
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F0F5F7]">
              Technologies explored.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#F0F5F7]/70 max-w-md">
            Languages, frameworks, databases, and developer tools I have worked
            with and continue exploring across projects.
          </p>
        </div>

        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <div
                key={category.id}
                className="skill-card glass-panel glass-panel-interactive group p-6 rounded-2xl flex flex-col justify-between"
              >
                <div className="flex items-start justify-between mb-5 pb-4 border-b border-[#B8D0DE]/12">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl border border-[#B8D0DE]/20 bg-[#354B60]/40 flex items-center justify-center text-[#B8D0DE] group-hover:bg-[#7394AC]/30 group-hover:border-[#B8D0DE]/40 transition-colors duration-200">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-medium text-[#F0F5F7]">
                        {category.title}
                      </h3>
                      <p className="text-xs font-mono text-[#B8D0DE]/65">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-[#101820]/45 border border-[#B8D0DE]/15 text-[#B8D0DE]/80">
                    {String(category.items.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-[#F0F5F7] bg-[#101820]/45 border border-[#B8D0DE]/16 hover:border-[#B8D0DE]/40 hover:bg-[#354B60]/45 transition-[border-color,background-color] duration-150"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
