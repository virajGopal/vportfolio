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
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-[#B8D0DE]/12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="glass-panel relative rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden">
          {/* Ambient ice-blue radial reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#7394AC]/20 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="contact-reveal font-mono text-xs tracking-[0.18em] text-[#7394AC] mb-4">
                07 · GET IN TOUCH
              </p>
              <h2 className="contact-reveal font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-[-0.03em] leading-[1.08] text-[#F0F5F7] mb-5">
                {PERSONAL_INFO.contact.heading}
              </h2>
              <p className="contact-reveal text-base sm:text-lg text-[#F0F5F7]/70 leading-relaxed max-w-xl mb-8">
                {PERSONAL_INFO.contact.description}
              </p>

              <div className="contact-reveal flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PERSONAL_INFO.contact.emailPlaceholder}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F0F5F7] text-[#101820] text-sm font-medium hover:bg-white tactile-btn"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send an Email</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3 max-w-full rounded-xl border border-[#B8D0DE]/22 bg-[#101820]/40 text-sm font-mono text-[#F0F5F7] hover:bg-[#354B60]/45 cursor-pointer tactile-btn"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#B8D0DE] shrink-0" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#7394AC] shrink-0" />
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
                className="flex items-center justify-between p-4 rounded-xl border border-[#B8D0DE]/16 bg-[#101820]/40 hover:bg-[#354B60]/40 hover:border-[#B8D0DE]/35 tactile-btn"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="w-4 h-4 text-[#F0F5F7]" />
                  <div>
                    <div className="text-sm font-medium text-[#F0F5F7]">
                      GitHub
                    </div>
                    <div className="text-xs font-mono text-[#B8D0DE]/65">
                      github.com/virajGopal
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B8D0DE]/70" />
              </a>

              <a
                href={PERSONAL_INFO.contact.linkedinPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-[#B8D0DE]/16 bg-[#101820]/40 hover:bg-[#354B60]/40 hover:border-[#B8D0DE]/35 tactile-btn"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="w-4 h-4 text-[#F0F5F7]" />
                  <div>
                    <div className="text-sm font-medium text-[#F0F5F7]">
                      LinkedIn
                    </div>
                    <div className="text-xs font-mono text-[#B8D0DE]/65">
                      linkedin.com/in/viraj-gopal (placeholder)
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B8D0DE]/70" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
