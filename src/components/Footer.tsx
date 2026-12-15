import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";
import { Monogram } from "./Monogram";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const currentYear = new Date().getFullYear();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".footer-reveal", {
          y: 16,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="border-t border-white/[0.07] py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="footer-reveal mx-auto max-w-6xl">
        <div className="float-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Left Identity */}
          <div className="flex items-center gap-3.5">
            <Monogram className="w-9 h-9 shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-base font-medium text-[#F4F7FB]">
                  {PERSONAL_INFO.fullName}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-white/[0.1] bg-white/[0.04] text-[10px] font-mono text-[#93C5FD]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                  AVAILABLE
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A9BB0] mt-1">
                <span>{PERSONAL_INFO.title}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#60A5FA]" />
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right Socials + Kinetic Back-to-Top */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PERSONAL_INFO.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl border border-white/[0.1] bg-white/[0.03] text-[#8A9BB0] hover:text-[#F4F7FB] hover:border-[#93C5FD]/40 hover:-translate-y-0.5 tactile-btn"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.contact.linkedinPlaceholder}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl border border-white/[0.1] bg-white/[0.03] text-[#8A9BB0] hover:text-[#F4F7FB] hover:border-[#93C5FD]/40 hover:-translate-y-0.5 tactile-btn"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.contact.emailPlaceholder}`}
              aria-label="Email"
              className="p-2.5 rounded-xl border border-white/[0.1] bg-white/[0.03] text-[#8A9BB0] hover:text-[#F4F7FB] hover:border-[#93C5FD]/40 hover:-translate-y-0.5 tactile-btn"
            >
              <Mail className="w-4 h-4" />
            </a>

            {/* Kinetic Back to Top Button */}
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#93C5FD]/25 bg-[#3B82F6]/15 text-xs font-mono text-[#F4F7FB] hover:bg-[#3B82F6]/30 hover:border-[#93C5FD]/45 cursor-pointer tactile-btn"
            >
              <span>Back to top</span>
              <span className="relative w-3.5 h-3.5 overflow-hidden inline-flex items-center justify-center">
                <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-4" />
                <ArrowUp className="w-3.5 h-3.5 absolute translate-y-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-y-0" />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[#8A9BB0]/60 px-1">
          <span>&copy; {currentYear} {PERSONAL_INFO.fullName}.</span>
          <span>DESIGNED &amp; ENGINEERED WITH REACT, THREE.JS &amp; GSAP</span>
        </div>
      </div>
    </footer>
  );
}
