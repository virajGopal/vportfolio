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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="skills-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#A78BFA] mb-3">
              02 · TECHNICAL STACK
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
              Technologies explored.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#92929A] max-w-md">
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
                className="skill-card group p-6 rounded-2xl border border-white/[0.08] bg-[#111115] hover:border-white/[0.16] hover:bg-[#141419] transition-[border-color,background-color] duration-200 ease-[var(--ease-out)]"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="font-display text-lg font-medium text-[#F5F5F5]">
                      {category.title}
                    </h3>
                    <p className="text-xs font-mono text-[#92929A] mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-[#92929A] group-hover:text-[#A78BFA] group-hover:border-[#A78BFA]/30 transition-colors duration-200">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono text-[#F5F5F5] bg-white/[0.04] border border-white/[0.07] hover:border-[#A78BFA]/40 hover:bg-[#A78BFA]/10 transition-[border-color,background-color] duration-150"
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
