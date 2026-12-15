import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "../data/portfolio";
import { ProjectPreview } from "./ProjectPreview";
import { GitHubIcon } from "./SocialIcons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".projects-header", {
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
        const items = gsap.utils.toArray<HTMLElement>(".project-showcase");
        items.forEach((item) => {
          const preview = item.querySelector(".project-preview-wrap");
          const details = item.querySelector(".project-details-wrap");

          if (preview) {
            gsap.from(preview, {
              y: 24,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                once: true,
              },
            });
          }

          if (details) {
            gsap.from(details, {
              y: 20,
              opacity: 0,
              duration: 0.6,
              delay: 0.08,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                once: true,
              },
            });
          }
        });
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.07] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <div className="projects-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-18 sm:mb-24">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#60A5FA] mb-3">
              03 · FEATURED WORK
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] text-[#F4F7FB]">
              <span className="font-light text-[#93C5FD]/85">Selected </span>
              <span className="font-medium">projects.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#8A9BB0] max-w-md">
            Practical applications exploring full-stack media pipelines,
            AI-assisted classroom workflows, and web interface craft.
          </p>
        </div>

        {/* Cinematic Immersive Case-Study Showcases */}
        <div className="space-y-24 sm:space-y-32">
          {PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={project.id}
                className="project-showcase relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Oversized Watermark Typography Behind Composition */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-10 left-0 right-0 flex justify-center overflow-hidden"
                >
                  <span className="font-display text-[4.5rem] sm:text-[7rem] lg:text-[8.5rem] font-semibold tracking-[-0.04em] text-[#60A5FA]/[0.04] uppercase whitespace-nowrap">
                    {project.title}
                  </span>
                </div>

                {/* Visual Preview Stage */}
                <div
                  className={`project-preview-wrap relative lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Focused Electric-Blue Light Pool */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-6 spot-light-blue blur-2xl opacity-80"
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-left group relative block rounded-2xl focus-visible:outline-none cursor-pointer"
                    aria-label={`Inspect ${project.title} details`}
                  >
                    <div className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-1.5">
                      <ProjectPreview type={project.previewType} />
                    </div>
                  </button>

                  {/* Selective Floating Glass Badge */}
                  <div className="hidden sm:flex float-pill absolute -bottom-4 right-5 z-20 rounded-full px-4 py-1.5 items-center gap-2 text-[11px] font-mono text-[#F4F7FB]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
                    <span>{project.features[0]}</span>
                  </div>
                </div>

                {/* Details */}
                <div
                  className={`project-details-wrap relative z-10 lg:col-span-5 flex flex-col items-start ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[#3B82F6]/15 border border-[#93C5FD]/25 text-[#93C5FD]">
                      PROJECT {project.number}
                    </span>
                    <span className="font-mono text-xs tracking-wider text-[#60A5FA]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-[#F4F7FB]">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-sm font-mono text-[#93C5FD] mt-1.5">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="text-sm sm:text-base text-[#8A9BB0] leading-relaxed mt-4 mb-5">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <ul className="w-full grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 mb-5 text-xs text-[#F4F7FB]/85">
                    {project.features.slice(0, 4).map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {project.statusNote && (
                    <p className="text-xs font-mono text-[#93C5FD] px-3 py-2 rounded-lg border border-[#93C5FD]/20 bg-[#3B82F6]/[0.08] mb-5">
                      {project.statusNote}
                    </p>
                  )}

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono text-[#F4F7FB] bg-white/[0.04] border border-white/[0.09]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F7FB] text-[#05070B] text-xs font-medium hover:bg-white cursor-pointer btn-primary-glide"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.14] bg-white/[0.03] text-xs font-medium text-[#F4F7FB] hover:bg-white/[0.08] hover:border-[#93C5FD]/35 tactile-btn"
                      >
                        {link.type === "github" ? (
                          <GitHubIcon className="w-3.5 h-3.5" />
                        ) : (
                          <ExternalLink className="w-3.5 h-3.5" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal / Drawer */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="float-card relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-xs text-[#60A5FA] mb-1.5">
                  PROJECT {selectedProject.number} · {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-medium text-[#F4F7FB]"
                >
                  {selectedProject.title}
                  {selectedProject.subtitle
                    ? ` — ${selectedProject.subtitle}`
                    : ""}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="p-2 rounded-lg border border-white/[0.12] bg-white/[0.04] text-[#8A9BB0] hover:text-[#F4F7FB] cursor-pointer tactile-btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ProjectPreview type={selectedProject.previewType} />

            <p className="text-sm sm:text-base text-[#8A9BB0] leading-relaxed mt-6">
              {selectedProject.description}
            </p>

            {selectedProject.statusNote && (
              <p className="text-xs font-mono text-[#93C5FD] mt-4 p-3 rounded-lg bg-[#3B82F6]/10 border border-[#93C5FD]/20">
                {selectedProject.statusNote}
              </p>
            )}

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#60A5FA] mb-3">
                Key Capabilities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProject.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-[#F4F7FB]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#60A5FA] mb-3">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono text-[#F4F7FB] bg-white/[0.05] border border-white/[0.09]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {selectedProject.links.length > 0 && (
              <div className="mt-8 pt-5 border-t border-white/[0.08] flex flex-wrap gap-3">
                {selectedProject.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F7FB] text-[#05070B] text-xs font-medium hover:bg-white tactile-btn"
                  >
                    {link.type === "github" ? (
                      <GitHubIcon className="w-3.5 h-3.5" />
                    ) : (
                      <ExternalLink className="w-3.5 h-3.5" />
                    )}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
