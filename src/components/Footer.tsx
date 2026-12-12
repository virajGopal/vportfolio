import { ArrowUp, Mail } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolio";
import { Monogram } from "./Monogram";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#B8D0DE]/12 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Monogram className="w-8 h-8" />
          <div>
            <div className="font-display text-sm font-medium text-[#F0F5F7]">
              {PERSONAL_INFO.fullName}
            </div>
            <div className="text-xs text-[#B8D0DE]/65">
              {PERSONAL_INFO.title} · &copy; {currentYear}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg border border-[#B8D0DE]/16 bg-[#354B60]/25 text-[#B8D0DE]/75 hover:text-[#F0F5F7] hover:border-[#B8D0DE]/35 tactile-btn"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.contact.linkedinPlaceholder}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg border border-[#B8D0DE]/16 bg-[#354B60]/25 text-[#B8D0DE]/75 hover:text-[#F0F5F7] hover:border-[#B8D0DE]/35 tactile-btn"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.contact.emailPlaceholder}`}
            aria-label="Email"
            className="p-2 rounded-lg border border-[#B8D0DE]/16 bg-[#354B60]/25 text-[#B8D0DE]/75 hover:text-[#F0F5F7] hover:border-[#B8D0DE]/35 tactile-btn"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#B8D0DE]/16 bg-[#354B60]/25 text-xs font-mono text-[#B8D0DE]/80 hover:text-[#F0F5F7] hover:border-[#B8D0DE]/35 cursor-pointer tactile-btn"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
