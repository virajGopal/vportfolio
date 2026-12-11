import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/portfolio";
import { Monogram } from "./Monogram";

interface NavbarProps {
  activeSection: string;
  onNavigate?: (id: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const navListRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const updateIndicator = useCallback(() => {
    const activeEl = linkRefs.current[activeSection];
    const listEl = navListRef.current;
    if (!activeEl || !listEl) return;

    const listRect = listEl.getBoundingClientRect();
    const linkRect = activeEl.getBoundingClientRect();

    setIndicator({
      left: linkRect.left - listRect.left,
      width: linkRect.width,
      ready: true,
    });
  }, [activeSection]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  useEffect(() => {
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate?.(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto max-w-5xl rounded-2xl border transition-[background-color,border-color,box-shadow] duration-300 ease-[var(--ease-out)] ${
          scrolled
            ? "bg-[#09090B]/80 border-white/[0.1] backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-[#09090B]/50 border-white/[0.06] backdrop-blur-md"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 h-14">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("home");
            }}
            className="flex items-center gap-2.5 group tactile-btn"
            aria-label="Viraj Gopal — Back to top"
          >
            <Monogram className="w-8 h-8 transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-105" />
            <span className="font-display text-sm font-medium tracking-tight text-[#F5F5F5] hidden sm:inline">
              Viraj Gopal
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul ref={navListRef} className="relative hidden md:flex items-center gap-1">
            {/* Sliding Active Pill Indicator */}
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                width: `${indicator.width}px`,
                opacity: indicator.ready ? 1 : 0,
              }}
              className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-lg bg-white/[0.08] border border-[#A78BFA]/30 shadow-[0_0_20px_rgba(167,139,250,0.18)] transition-[transform,width,opacity] duration-[450ms] ease-[var(--ease-out)]"
            />
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    ref={(el) => {
                      linkRefs.current[link.id] = el;
                    }}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`relative z-10 px-3.5 py-1.5 text-[13px] font-medium rounded-lg inline-flex items-center transition-[color,transform,text-shadow] duration-300 ease-[var(--ease-out)] hover:scale-[1.03] active:scale-[0.97] ${
                      isActive
                        ? "text-white drop-shadow-[0_0_10px_rgba(167,139,250,0.45)]"
                        : "text-[#92929A] hover:text-[#F5F5F5]"
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-[#A78BFA] transition-[opacity,transform] duration-300 ease-[var(--ease-out)] ${
                          isActive ? "opacity-100 scale-100" : "opacity-0 scale-0 w-0"
                        }`}
                      />
                      {link.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("contact");
              }}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg text-[13px] font-medium bg-[#F5F5F5] text-[#09090B] hover:bg-white tactile-btn"
            >
              Let&apos;s Connect
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#F5F5F5] hover:bg-white/[0.08] tactile-btn"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          id="mobile-nav-menu"
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-[var(--ease-drawer)] ${
            mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pb-4 pt-2 border-t border-white/[0.06] flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between tactile-btn ${
                    isActive
                      ? "bg-white/[0.07] text-[#F5F5F5]"
                      : "text-[#92929A] hover:text-[#F5F5F5] hover:bg-white/[0.03]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
