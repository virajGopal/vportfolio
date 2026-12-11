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
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="cert-header flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#A78BFA] mb-3">
              06 · CREDENTIALS
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
              Certifications.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="cert-card p-6 sm:p-7 rounded-2xl border border-white/[0.08] bg-[#111115] flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-[#A78BFA]/10 border border-[#A78BFA]/20 flex items-center justify-center text-[#A78BFA] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-medium text-[#F5F5F5]">
                  {cert.name}
                </h3>
                <p className="text-xs font-mono text-[#A78BFA] mt-0.5">
                  {cert.fullName}
                </p>
                <p className="text-sm text-[#92929A] leading-relaxed mt-2.5">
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
