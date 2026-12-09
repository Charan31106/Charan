"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { projects, ProjectCategory, Project } from "@/data/projects";
import { SectionHeader } from "./ui/section-header";
import {
  ExternalLink,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Network,
  Workflow,
  Layers,
  Monitor,
  Code2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { ProjectModal } from "./project-modal";
import { ProjectVisual } from "./project-visuals";
import { TiltCard } from "./ui/tilt-card";
import Image from "next/image";

const filters: ProjectCategory[] = ['ALL', 'AI', 'HARDWARE', 'ROBOTICS', 'WEB', 'DATA', 'SPACE', 'ACCESSIBILITY'];

function extractRepoSlug(githubUrl?: string): string | null {
  if (!githubUrl) return null;
  try {
    const url = new URL(githubUrl);
    return url.pathname.replace(/^\/+/, "");
  } catch {
    return null;
  }
}

export function SystemsGrid() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('ALL');
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0].id);
  const [stageMode, setStageMode] = useState<'preview' | 'architecture'>('preview');
  const [selectedModalProject, setSelectedModalProject] = useState<Project | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(
    () => projects.filter((p) => (activeFilter === 'ALL' ? true : p.category.includes(activeFilter))),
    [activeFilter]
  );

  const activeIndex = useMemo(() => {
    const idx = filteredProjects.findIndex((p) => p.id === activeProjectId);
    return idx >= 0 ? idx : 0;
  }, [filteredProjects, activeProjectId]);

  const activeProject = filteredProjects[activeIndex] || filteredProjects[0];

  const handleFilterChange = (filter: ProjectCategory) => {
    setActiveFilter(filter);
    const nextList = projects.filter((p) => (filter === 'ALL' ? true : p.category.includes(filter)));
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeProjectId)) {
      setActiveProjectId(nextList[0].id);
    }
  };

  const handleStep = (dir: -1 | 1) => {
    if (filteredProjects.length <= 1) return;
    const nextIdx = (activeIndex + dir + filteredProjects.length) % filteredProjects.length;
    setActiveProjectId(filteredProjects[nextIdx].id);
  };

  const repoSlug = extractRepoSlug(activeProject?.github);

  return (
    <section id="systems" className="py-20 md:py-24 relative">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 xl:px-16">
        <SectionHeader
          number="01"
          title="Systems I've Built"
          subtitle="Select any system from the index to explore its live interface, repository, and engineering architecture."
          rightSlot={
            <div className="inline-flex items-center gap-2">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest text-cyan-300 bg-white/[0.04] px-3 py-1.5 rounded-md border border-white/10 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>
                  {String(activeIndex + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')} SELECTED
                </span>
              </div>

              <div className="inline-flex items-center gap-1">
                <button
                  onClick={() => handleStep(-1)}
                  disabled={filteredProjects.length <= 1}
                  className="p-1.5 rounded-md border border-white/10 bg-white/[0.04] text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50 disabled:opacity-35 transition-colors cursor-pointer"
                  aria-label="Previous system"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  onClick={() => handleStep(1)}
                  disabled={filteredProjects.length <= 1}
                  className="p-1.5 rounded-md border border-white/10 bg-white/[0.04] text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50 disabled:opacity-35 transition-colors cursor-pointer"
                  aria-label="Next system"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          }
        />

        {/* Category Filters with Smooth Sliding Highlight */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                className={cn(
                  "relative px-3.5 py-1.5 text-[11px] font-mono tracking-widest transition-colors duration-200 border rounded-md cursor-pointer z-10",
                  isActive
                    ? "border-cyan-400/70 text-cyan-200"
                    : "border-white/10 text-gray-400 hover:text-gray-200 hover:border-cyan-400/40 bg-white/[0.02] backdrop-blur-sm"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="systems-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-md bg-cyan-500/20 shadow-[0_0_14px_rgba(34,211,238,0.18)]"
                  />
                )}
                {filter}
              </button>
            );
          })}
        </div>

        {/* ============================================================ */}
        {/* INTERACTIVE SPLIT COMMAND STAGE: SELECTOR + 3D STAGE         */}
        {/* ============================================================ */}
        {activeProject && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT COLUMN (4 cols): Compact Interactive System & Repo Index */}
            <div className="lg:col-span-4 flex flex-col gap-2 bg-[#060d20]/70 border border-white/10 rounded-xl p-3 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-white/10 mb-1">
                <span className="text-[10px] font-mono tracking-widest text-cyan-400/80 uppercase">
                  SYSTEM ROSTER ({filteredProjects.length})
                </span>
                <span className="text-[9px] font-mono text-gray-500 uppercase">
                  SELECT TO INSPECT
                </span>
              </div>

              <div className="flex flex-col gap-1.5 max-h-[540px] overflow-y-auto pr-0.5">
                {filteredProjects.map((project, idx) => {
                  const isSelected = project.id === activeProject.id;
                  const isLive = project.status === 'LIVE';

                  return (
                    <button
                      key={project.id}
                      onClick={() => setActiveProjectId(project.id)}
                      className={cn(
                        "group relative w-full text-left px-3.5 py-3 rounded-lg border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 z-10",
                        isSelected
                          ? "border-cyan-400/65 text-white"
                          : "border-transparent hover:border-white/12 bg-white/[0.015] hover:bg-white/[0.04] text-gray-300"
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="active-system-selector"
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-lg bg-cyan-500/14 shadow-[0_0_20px_rgba(34,211,238,0.14)]"
                        />
                      )}

                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={cn(
                            "text-[10px] font-mono px-1.5 py-0.5 rounded border shrink-0 transition-colors",
                            isSelected
                              ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200"
                              : "border-white/10 bg-white/[0.03] text-gray-500 group-hover:text-gray-300"
                          )}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>

                        <div className="min-w-0">
                          <div className={cn("text-sm font-medium truncate transition-colors", isSelected ? "text-cyan-200" : "text-white group-hover:text-cyan-300")}>
                            {project.title}
                          </div>
                          <div className="text-[10px] font-mono text-gray-400 truncate">
                            {project.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {project.github && (
                          <FaGithub size={12} className={cn("transition-colors", isSelected ? "text-cyan-300" : "text-gray-500 group-hover:text-gray-300")} title="Repository available" />
                        )}
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            isLive ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" : "bg-amber-400/80"
                          )}
                          title={project.status}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN (8 cols): Active 3D Interactive Stage & Dual-Mode Viewer */}
            <div className="lg:col-span-8 flex">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, filter: "blur(4px)" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full flex"
                >
                  <TiltCard
                    maxTilt={4.5}
                    glareOpacity={0.12}
                    hoverScale={1.006}
                    className="w-full flex flex-col justify-between border border-white/12 hover:border-cyan-400/50 rounded-xl bg-[#060d20]/85 backdrop-blur-2xl overflow-hidden transition-colors duration-300"
                  >
                    {/* Stage Chrome Header with Mode Toggle (Preview vs Architecture) */}
                    <div className="h-11 px-4 bg-white/[0.03] border-b border-white/10 flex items-center justify-between gap-3 select-none">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/60" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/60" />
                        </div>
                        <span className="text-[11px] font-mono text-cyan-300/80 truncate hidden sm:inline">
                          {activeProject.live
                            ? activeProject.live.replace(/^https?:\/\//, '')
                            : `SYSTEM://${activeProject.id}`}
                        </span>
                      </div>

                      {/* Interactive View Switcher */}
                      <div className="inline-flex items-center p-0.5 rounded-lg bg-[#030714]/90 border border-white/10">
                        <button
                          onClick={() => setStageMode('preview')}
                          className={cn(
                            "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono tracking-wider transition-colors cursor-pointer",
                            stageMode === 'preview'
                              ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
                              : "text-gray-400 hover:text-white border border-transparent"
                          )}
                        >
                          <Monitor size={11} />
                          <span>LIVE VIEW</span>
                        </button>
                        <button
                          onClick={() => setStageMode('architecture')}
                          className={cn(
                            "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono tracking-wider transition-colors cursor-pointer",
                            stageMode === 'architecture'
                              ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
                              : "text-gray-400 hover:text-white border border-transparent"
                          )}
                        >
                          <Cpu size={11} />
                          <span>ARCHITECTURE</span>
                        </button>
                      </div>
                    </div>

                    {/* Interactive Stage Viewport */}
                    <div className="relative w-full h-64 sm:h-72 md:h-80 bg-[#030714] border-b border-white/10 overflow-hidden">
                      <AnimatePresence mode="wait">
                        {stageMode === 'preview' ? (
                          <motion.div
                            key="mode-preview"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="relative w-full h-full group/stage"
                          >
                            {activeProject.image ? (
                              <>
                                <Image
                                  src={activeProject.image}
                                  alt={activeProject.title}
                                  fill
                                  unoptimized
                                  priority
                                  sizes="(max-width: 1024px) 100vw, 65vw"
                                  className="object-cover object-top group-hover/stage:scale-[1.03] transition-transform duration-700 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#060d20]/85 via-transparent to-transparent pointer-events-none" />
                              </>
                            ) : (
                              <div className="relative w-full h-full bg-[#030714]">
                                <ProjectVisual type={activeProject.visualType} variant="modal" className="opacity-95" />
                              </div>
                            )}

                            {/* Floating Status & Direct Launch Overlay */}
                            <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10">
                              <span className="text-[10px] font-mono tracking-widest text-cyan-200 border border-cyan-400/35 px-2.5 py-1 bg-[#030714]/90 rounded-md backdrop-blur-md">
                                {activeProject.status} • {activeProject.year}
                              </span>

                              {activeProject.live && (
                                <a
                                  href={activeProject.live}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-cyan-400 text-[#030714] font-mono text-[11px] font-semibold hover:bg-cyan-300 transition-colors shadow-[0_6px_20px_rgba(34,211,238,0.3)]"
                                >
                                  <span>LAUNCH LIVE APP</span>
                                  <ExternalLink size={12} />
                                </a>
                              )}
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="mode-arch"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="w-full h-full p-5 sm:p-6 overflow-y-auto flex flex-col justify-between bg-[#04091a]"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/10">
                                <div className="flex items-center gap-1.5 text-cyan-400 text-[10px] font-mono uppercase mb-1">
                                  <Cpu size={12} />
                                  <span>EXECUTION CORE</span>
                                </div>
                                <p className="text-xs font-mono text-gray-200 leading-relaxed">
                                  {activeProject.specs?.compute || activeProject.technologies[0]}
                                </p>
                              </div>

                              <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/10">
                                <div className="flex items-center gap-1.5 text-cyan-400 text-[10px] font-mono uppercase mb-1">
                                  <Network size={12} />
                                  <span>BUS & PROTOCOL</span>
                                </div>
                                <p className="text-xs font-mono text-gray-200 leading-relaxed">
                                  {activeProject.specs?.protocol || "HTTPS JSON // REST"}
                                </p>
                              </div>

                              <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/10">
                                <div className="flex items-center gap-1.5 text-cyan-400 text-[10px] font-mono uppercase mb-1">
                                  <Workflow size={12} />
                                  <span>PIPELINE FLOW</span>
                                </div>
                                <p className="text-xs font-mono text-gray-200 leading-relaxed">
                                  {activeProject.specs?.pipeline || "Ingestion → Inference → Interface"}
                                </p>
                              </div>

                              <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/10">
                                <div className="flex items-center gap-1.5 text-cyan-400 text-[10px] font-mono uppercase mb-1">
                                  <Layers size={12} />
                                  <span>DOMAIN / SCOPE</span>
                                </div>
                                <p className="text-xs font-mono text-gray-200 leading-relaxed">
                                  {activeProject.specs?.domain || activeProject.category.join(" // ")}
                                </p>
                              </div>
                            </div>

                            {activeProject.longDescription && (
                              <div className="mt-3 p-3.5 rounded-lg bg-cyan-500/8 border border-cyan-400/25 text-xs text-gray-300 font-light leading-relaxed">
                                <span className="font-mono text-[10px] text-cyan-300 uppercase tracking-wider block mb-1">
                                  SYSTEM NOTES
                                </span>
                                {activeProject.longDescription}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Active System Dossier & Interactive Repo Bar */}
                    <div className="p-6 md:p-7 flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                          <h3 className="text-xl md:text-2xl font-medium text-white">
                            {activeProject.title}
                          </h3>
                          <span className="text-xs font-mono text-cyan-300/90">
                            {activeProject.subtitle}
                          </span>
                        </div>
                        <p className="text-sm text-gray-300 font-light leading-relaxed mb-5">
                          {activeProject.description}
                        </p>
                      </div>

                      {/* Bottom Bar: Stack Pills + Interactive Repo Link + Expand Modal */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-white/10">
                        <div className="flex flex-wrap gap-1.5">
                          {activeProject.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] font-mono text-cyan-200/90 bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/10"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {activeProject.github && (
                            <a
                              href={activeProject.github}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/[0.04] hover:bg-white/[0.09] border border-white/12 hover:border-cyan-400/50 text-xs font-mono text-gray-200 hover:text-cyan-200 transition-all"
                            >
                              <FaGithub size={14} className="text-cyan-400" />
                              <span className="truncate max-w-[170px]">{repoSlug || "Repository"}</span>
                            </a>
                          )}

                          <button
                            onClick={() => setSelectedModalProject(activeProject)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-cyan-500/15 hover:bg-cyan-400 hover:text-[#030714] border border-cyan-400/40 text-xs font-mono text-cyan-200 transition-all cursor-pointer"
                          >
                            <Code2 size={13} />
                            <span>Case File</span>
                            <ArrowUpRight size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </section>
  );
}
