import { useCallback, useEffect, useRef, useState } from "react";

import { NAV_LINKS } from "./data/portfolio";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Interests } from "./components/Interests";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

import ConstellationGrid from "@/components/ui/constellation-grid";

export function App() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const manualLockUntilRef = useRef<number>(0);

  const handleNavigate = useCallback((id: string) => {
    setActiveSection(id);
    manualLockUntilRef.current = performance.now() + 800;
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        if (performance.now() < manualLockUntilRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#05070B] text-[#F4F7FB]">

      {/* Almost-black midnight base with subtle grain */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-cinema-grain" />

      {/* Subtle Constellation Motion Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-40">
        <ConstellationGrid />
      </div>

      {/* Website Content */}
      <div className="relative z-10">

        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Interests />
          <Certifications />
          <Contact />
        </main>

        <Footer />

      </div>
    </div>
  );
}

export default App;