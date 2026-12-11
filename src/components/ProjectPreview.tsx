import {
  Activity,
  Bell,
  CheckCircle2,
  Download,
  Film,
  Globe,
  MessageSquare,
  Terminal,
  Users,
} from "lucide-react";
import type { ProjectItem } from "../data/portfolio";

interface ProjectPreviewProps {
  type: ProjectItem["previewType"];
}

export function ProjectPreview({ type }: ProjectPreviewProps) {
  if (type === "vidora") {
    return (
      <div className="relative w-full aspect-[16/10] rounded-2xl border border-white/[0.1] bg-[#0D0D11] overflow-hidden p-5 sm:p-7 flex flex-col justify-between">
        {/* Subtle violet ambient corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#8B5CF6]/15 blur-3xl"
        />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-3.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA]/60" />
            <span className="ml-2 font-mono text-[11px] text-[#92929A]">
              vidora.app / pipeline
            </span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#A78BFA]/15 text-[#A78BFA] border border-[#A78BFA]/25">
            DOCKER · FFMPEG · BUN
          </span>
        </div>

        {/* Center Pipeline UI */}
        <div className="relative z-10 my-auto py-4 space-y-3.5">
          <div className="p-3.5 rounded-xl border border-white/[0.08] bg-white/[0.025] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[#A78BFA]/15 border border-[#A78BFA]/25 flex items-center justify-center text-[#A78BFA] shrink-0">
                <Film className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium text-[#F5F5F5] truncate">
                  Stream Extraction &amp; Muxing
                </div>
                <div className="text-[11px] font-mono text-[#92929A] truncate">
                  yt-dlp metadata → FFmpeg container merge
                </div>
              </div>
            </div>
            <span className="font-mono text-[11px] text-emerald-400 shrink-0">
              1080p60
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "Extract", status: "Ready", icon: Terminal },
              { label: "Transcode", status: "Active", icon: Activity },
              { label: "Download", status: "Stream", icon: Download },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.label}
                  className="p-3 rounded-xl border border-white/[0.06] bg-white/[0.02]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#A78BFA] mb-2" />
                  <div className="text-xs font-medium text-[#F5F5F5]">
                    {step.label}
                  </div>
                  <div className="text-[10px] font-mono text-[#92929A]">
                    {step.status}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative z-10 space-y-1.5">
          <div className="flex justify-between font-mono text-[10px] text-[#92929A]">
            <span>MEDIA STREAM BUFFER</span>
            <span className="text-[#F5F5F5]">78%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "olive") {
    return (
      <div className="relative w-full aspect-[16/10] rounded-2xl border border-white/[0.1] bg-[#0D0D11] overflow-hidden p-5 sm:p-7 flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl"
        />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-3.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] text-[#F5F5F5]">
              OLIVE · SMART CLASSROOM
            </span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-[#92929A] border border-white/[0.08]">
            REACT NATIVE · EXPO
          </span>
        </div>

        {/* Mobile & Dashboard Dual Modules */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto py-3">
          <div className="p-3.5 rounded-xl border border-white/[0.08] bg-white/[0.025] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#A78BFA]">
                ATTENDANCE &amp; CCTV AI
              </span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-xs font-medium text-[#F5F5F5]">
              Automated Classroom Analysis
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[11px] text-[#92929A]">
                <span>Digital Attendance</span>
                <span className="font-mono text-[#F5F5F5]">Synced</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#92929A]">
                <span>Parent Alerts</span>
                <span className="font-mono text-emerald-400">Enabled</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-white/[0.08] bg-white/[0.025] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#92929A]">
                ROLE DASHBOARDS
              </span>
              <Users className="w-3.5 h-3.5 text-[#A78BFA]" />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                <MessageSquare className="w-3 h-3 text-[#A78BFA] mb-1" />
                <div className="text-[11px] text-[#F5F5F5]">Chatrooms</div>
              </div>
              <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                <Bell className="w-3 h-3 text-[#A78BFA] mb-1" />
                <div className="text-[11px] text-[#F5F5F5]">Notices</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer strip */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#92929A] pt-2 border-t border-white/[0.06]">
          <span>TEACHER · STUDENT · PARENT VIEWS</span>
          <span className="text-[#A78BFA]">CONCEPT ARCHITECTURE</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl border border-white/[0.1] bg-[#0D0D11] overflow-hidden p-5 sm:p-7 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#A78BFA]/10 blur-3xl"
      />

      {/* Browser Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-3.5">
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-[#A78BFA]" />
          <span className="font-mono text-[11px] text-[#92929A]">
            portfolioofviraj.netlify.app
          </span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-[#F5F5F5] border border-white/[0.08]">
          LIVE SITE
        </span>
      </div>

      {/* Editorial Wireframe Preview */}
      <div className="relative z-10 my-auto py-4 space-y-3">
        <div className="font-mono text-[10px] tracking-[0.16em] text-[#A78BFA]">
          VIRAJ GOPAL · DIGITAL SPACE
        </div>
        <div className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F5F5] leading-tight">
          Showcasing engineering, projects &amp; design craft.
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          <span className="px-2.5 py-1 rounded-md bg-white/[0.06] text-[11px] font-mono text-[#F5F5F5]">
            Responsive Layout
          </span>
          <span className="px-2.5 py-1 rounded-md bg-white/[0.04] text-[11px] font-mono text-[#92929A]">
            Project Archive
          </span>
          <span className="px-2.5 py-1 rounded-md bg-white/[0.04] text-[11px] font-mono text-[#92929A]">
            Netlify Edge
          </span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#92929A] pt-2 border-t border-white/[0.06]">
        <span>WEB DEVELOPMENT</span>
        <span>VG MONOGRAM</span>
      </div>
    </div>
  );
}
