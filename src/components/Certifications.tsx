import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Award } from "lucide-react";
import { CERTIFICATIONS } from "../data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cert-header", {
          y: 16,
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
        gsap.from(".cert-card", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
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
      id="certifications"
      ref={sectionRef}
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#B8D0DE]/12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="cert-header flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#7394AC] mb-3">
              06 · CREDENTIALS
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#F0F5F7]">
              Certifications.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="cert-card glass-panel glass-panel-interactive p-6 sm:p-7 rounded-2xl flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#354B60]/45 border border-[#B8D0DE]/25 flex items-center justify-center text-[#B8D0DE] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-medium text-[#F0F5F7]">
                    {cert.name}
                  </h3>
                  <span className="font-mono text-[10px] tracking-wider px-2 py-0.5 rounded bg-[#101820]/45 border border-[#B8D0DE]/16 text-[#B8D0DE]/75">
                    CREDENTIAL
                  </span>
                </div>
                <p className="text-xs font-mono text-[#7394AC] mt-1">
                  {cert.fullName}
                </p>
                <p className="text-sm text-[#F0F5F7]/70 leading-relaxed mt-2.5">
                  {cert.scope}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
