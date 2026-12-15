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
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="cert-header flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#60A5FA] mb-3">
              06 · CREDENTIALS
            </p>
            <h2 className="font-display text-2xl sm:text-4xl tracking-[-0.03em] text-[#F4F7FB]">
              <span className="font-light text-[#93C5FD]/85">Verified </span>
              <span className="font-medium">Certifications.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="cert-card float-card float-card-interactive p-6 sm:p-7 rounded-2xl flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#3B82F6]/20 border border-[#93C5FD]/25 flex items-center justify-center text-[#93C5FD] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-medium text-[#F4F7FB]">
                    {cert.name}
                  </h3>
                  <span className="font-mono text-[10px] tracking-wider px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.09] text-[#8A9BB0]">
                    CREDENTIAL
                  </span>
                </div>
                <p className="text-xs font-mono text-[#60A5FA] mt-1">
                  {cert.fullName}
                </p>
                <p className="text-sm text-[#8A9BB0] leading-relaxed mt-2.5">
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
