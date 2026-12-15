import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".contact-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.contact.emailPlaceholder);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.07] overflow-hidden"
    >
      {/* Bottom-center electric-blue stage light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-1/2 -translate-x-1/2 w-[780px] h-[340px] spot-light-blue blur-3xl opacity-80"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="float-card relative rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="contact-reveal font-mono text-xs tracking-[0.18em] text-[#60A5FA] mb-4">
                07 · GET IN TOUCH
              </p>
              <h2 className="contact-reveal font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.035em] leading-[1.06] text-[#F4F7FB] mb-5">
                {PERSONAL_INFO.contact.heading}
              </h2>
              <p className="contact-reveal text-base sm:text-lg text-[#8A9BB0] leading-relaxed max-w-xl mb-8">
                {PERSONAL_INFO.contact.description}
              </p>

              <div className="contact-reveal flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PERSONAL_INFO.contact.emailPlaceholder}`}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F4F7FB] text-[#05070B] text-sm font-medium hover:bg-white btn-primary-glide"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send an Email</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3 max-w-full rounded-xl border border-white/[0.14] bg-white/[0.03] text-sm font-mono text-[#F4F7FB] hover:bg-white/[0.08] hover:border-[#93C5FD]/35 cursor-pointer tactile-btn"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#22C55E] shrink-0" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#60A5FA] shrink-0" />
                      <span className="truncate">{PERSONAL_INFO.contact.emailPlaceholder}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social & Profile Links */}
            <div className="contact-reveal lg:col-span-5 space-y-3">
              <a
                href={PERSONAL_INFO.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-white/[0.1] bg-white/[0.025] hover:bg-white/[0.06] hover:border-[#93C5FD]/35 tactile-btn"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="w-4 h-4 text-[#F4F7FB]" />
                  <div>
                    <div className="text-sm font-medium text-[#F4F7FB]">
                      GitHub
                    </div>
                    <div className="text-xs font-mono text-[#8A9BB0]">
                      github.com/virajGopal
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8A9BB0]" />
              </a>

              <a
                href={PERSONAL_INFO.contact.linkedinPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-white/[0.1] bg-white/[0.025] hover:bg-white/[0.06] hover:border-[#93C5FD]/35 tactile-btn"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="w-4 h-4 text-[#F4F7FB]" />
                  <div>
                    <div className="text-sm font-medium text-[#F4F7FB]">
                      LinkedIn
                    </div>
                    <div className="text-xs font-mono text-[#8A9BB0]">
                      linkedin.com/in/viraj-gopal (placeholder)
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8A9BB0]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
