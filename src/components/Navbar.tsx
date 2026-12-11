import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/portfolio";
import { Monogram } from "./Monogram";

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-lg tactile-btn inline-flex items-center ${
                      isActive
                        ? "text-[#F5F5F5]"
                        : "text-[#92929A] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-white/[0.07] border border-white/[0.08]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
                      )}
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
