"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SectionHeader } from "./ui/section-header";
import { evidenceData, EvidenceCategory, EvidenceItem } from "@/data/evidence";
import { cn } from "@/lib/utils";
import { X, Award, ExternalLink } from "lucide-react";
import { TiltCard } from "./ui/tilt-card";

const filters: { id: EvidenceCategory | 'all', label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'hackathon', label: 'HACKATHONS' },
  { id: 'hardware', label: 'HARDWARE' },
  { id: 'activity', label: 'ACTIVITIES' },
  { id: 'certificate', label: 'CERTIFICATES' },
];

export function BeyondBuilding() {
  const [activeFilter, setActiveFilter] = useState<EvidenceCategory | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<EvidenceItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Handle escape key for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    if (selectedItem) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedItem]);

  const certificateItems = evidenceData.filter(
    (item) => item.category === 'certificate' || Boolean(item.certificateAsset)
  );

  const nonCertificateItems = evidenceData.filter((item) => {
    if (item.category === 'certificate' || Boolean(item.certificateAsset)) return false;
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const showCertificateReel =
    activeFilter === 'all' || activeFilter === 'hackathon' || activeFilter === 'certificate';
  const showOtherRecords =
    activeFilter === 'all' || activeFilter === 'hardware' || activeFilter === 'activity';

  return (
    <section id="beyond" className="py-20 md:py-24 relative bg-transparent border-t border-cyan-500/20 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 xl:px-16 relative z-10">
        <SectionHeader 
          number="04" 
          title="Beyond Building" 
          subtitle="The work behind the systems."
          rightSlot={
            <p className="text-gray-400 font-light max-w-sm text-xs md:text-sm leading-relaxed lg:text-right hidden md:block">
              A record of the experiments, engineering events, prototypes and documentation that shaped the systems I build.
            </p>
          }
        />

        {/* Filters with Smooth Sliding Pill */}
        <div className="flex flex-wrap gap-2.5 md:gap-3 mb-10">
          {filters.map(filter => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "relative px-4 py-2 text-[10px] md:text-xs font-mono tracking-widest rounded-sm transition-colors duration-200 border cursor-pointer z-10",
                  isActive
                    ? "border-cyan-400/70 text-white" 
                    : "border-cyan-500/20 bg-navy-900/50 text-gray-400 hover:text-gray-200 hover:border-cyan-400/45"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="evidence-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-sm bg-cyan-500/18 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                  />
                )}
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* ============================================================ */}
        {/* CONTINUOUS HORIZONTAL MOVING CERTIFICATE REEL                */}
        {/* ============================================================ */}
        <AnimatePresence mode="wait">
          {showCertificateReel && (
            <motion.div
              key="certificate-reel"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="mb-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 px-1">
                <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-cyan-300 uppercase">
                  <Award size={13} className="text-cyan-400" />
                  <span>VERIFIED HACKATHON CERTIFICATES</span>
                </div>
                <span className="text-[10px] font-mono tracking-wider text-gray-400">
                  HOVER TO PAUSE • CLICK TO INSPECT
                </span>
              </div>

              {/* Infinite Marquee Track with Smooth Edge Fade */}
              <div
                className={cn(
                  "marquee-wrapper relative -mx-2 px-2 py-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]",
                  prefersReducedMotion && "overflow-x-auto [mask-image:none]"
                )}
              >
                <div className={cn(prefersReducedMotion ? "flex gap-6" : "animate-marquee")}>
                  {(prefersReducedMotion ? certificateItems : [...certificateItems, ...certificateItems]).map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="w-[300px] sm:w-[360px] md:w-[400px] shrink-0 mr-6"
                    >
                      <TiltCard
                        onClick={() => setSelectedItem(item)}
                        maxTilt={5}
                        glareOpacity={0.14}
                        hoverScale={1.015}
                        className="group relative flex flex-col border border-white/12 bg-[#060d20]/80 hover:border-cyan-400/60 transition-colors duration-300 cursor-pointer overflow-hidden rounded-xl backdrop-blur-2xl h-full"
                      >
                        {/* Certificate Image Viewport */}
                        <div className="relative w-full h-48 sm:h-56 bg-[#02050f] border-b border-white/10 overflow-hidden">
                          {item.image && (
                            <>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#060d20] via-transparent to-transparent opacity-70 pointer-events-none" />
                            </>
                          )}

                          {/* Top Year + Verified Overlay */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                            <span className="text-[9px] font-mono tracking-widest text-emerald-300 flex items-center gap-1.5 bg-[#030714]/85 px-2.5 py-1 rounded-full border border-emerald-400/35 backdrop-blur-md">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              VERIFIED
                            </span>
                            {item.year && (
                              <span className="text-[9px] font-mono tracking-widest text-cyan-200 bg-[#030714]/85 border border-cyan-400/35 px-2.5 py-1 rounded-full backdrop-blur-md">
                                {item.year}
                              </span>
                            )}
                          </div>

                          {/* Inspect Hover Cue */}
                          <div className="absolute bottom-3 right-3 pointer-events-none">
                            <span className="inline-flex items-center gap-1.5 text-[9px] font-mono tracking-widest text-cyan-200 bg-[#030714]/90 px-2.5 py-1 rounded-md border border-cyan-400/30 backdrop-blur-md group-hover:border-cyan-300 transition-colors">
                              <span>INSPECT</span>
                              <ExternalLink size={10} />
                            </span>
                          </div>
                        </div>

                        {/* Metadata Strip */}
                        <div className="p-5 flex flex-col justify-between flex-1">
                          <div>
                            <div className="text-[9px] font-mono tracking-widest text-cyan-400/80 uppercase mb-1">
                              {item.type}
                            </div>
                            <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                              {item.title}
                            </h3>
                            {item.subtitle && (
                              <p className="text-[11px] font-mono text-gray-400 mt-1 line-clamp-1">
                                {item.subtitle}
                              </p>
                            )}
                          </div>

                          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-[10px] font-mono">
                            <span className="text-cyan-300/90 truncate">
                              {item.achievement || item.location}
                            </span>
                            <span className="text-gray-500 shrink-0">{item.date}</span>
                          </div>
                        </div>
                      </TiltCard>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================================ */}
        {/* COMPACT HORIZONTAL ROW FOR HARDWARE & ENGINEERING ACTIVITIES */}
        {/* ============================================================ */}
        {showOtherRecords && nonCertificateItems.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-4 px-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70" />
              <span>PROTOTYPE LOGS & CLUB LEADERSHIP</span>
            </div>

            <div className={cn(
              "grid gap-6",
              nonCertificateItems.length === 1
                ? "grid-cols-1"
                : nonCertificateItems.length === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 md:grid-cols-3"
            )}>
              <AnimatePresence mode="popLayout">
                {nonCertificateItems.map((item, index) => (
                  <motion.div
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    key={item.id}
                    className="w-full h-full flex"
                  >
                    <TiltCard
                      onClick={() => setSelectedItem(item)}
                      maxTilt={5}
                      glareOpacity={0.12}
                      className="group relative flex flex-col justify-between p-6 border border-white/10 bg-[#060d20]/75 hover:border-cyan-400/55 transition-colors duration-300 cursor-pointer overflow-hidden rounded-xl backdrop-blur-2xl w-full"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <span className="text-[10px] font-mono tracking-widest text-cyan-400/75 uppercase">
                            {String(index + 1).padStart(2, '0')} / {item.category}
                          </span>
                          <span className="text-[9px] font-mono tracking-widest text-cyan-300 border border-cyan-400/30 px-2 py-0.5 rounded-sm bg-cyan-500/10">
                            {item.type}
                          </span>
                        </div>

                        <h3 className="text-lg font-medium text-white mb-1.5 group-hover:text-cyan-300 transition-colors">
                          {item.title}
                        </h3>
                        {item.subtitle && (
                          <p className="text-xs font-mono text-cyan-300/80 mb-2">{item.subtitle}</p>
                        )}
                        {item.description && (
                          <p className="text-xs sm:text-sm text-gray-300 font-light line-clamp-3 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>

                      {item.tags && item.tags.length > 0 && (
                        <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                          {item.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.03] border border-white/10 text-gray-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </TiltCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Transition to Currently Building */}
        <div className="mt-16 flex justify-center">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-navy-950/70 text-[10px] font-mono tracking-widest text-gray-400 uppercase">
            <span>ARCHIVE</span>
            <span className="text-cyan-400">──→</span>
            <span className="text-cyan-300">ACTIVE DEVELOPMENT</span>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-navy-950/80 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div 
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-4xl max-h-[92vh] bg-[#070e1c] border border-cyan-500/40 rounded-sm shadow-[0_0_50px_rgba(34,211,238,0.15)] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-4 border-b border-cyan-500/30 bg-navy-900/60 backdrop-blur-md">
                <div className="text-[10px] font-mono tracking-widest text-cyan-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  EVIDENCE ARCHIVE / {selectedItem.category.toUpperCase()} / {String(selectedItem.id).toUpperCase()}
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="p-1.5 text-gray-400 hover:text-white hover:bg-navy-800/80 rounded transition-colors"
                  aria-label="Close documentation modal"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Image / Pending Asset Container */}
              <div className="flex-1 bg-[#02050b] min-h-[300px] md:min-h-[440px] flex items-center justify-center relative overflow-hidden p-4 md:p-6">
                {selectedItem.image ? (
                  <div className="relative max-w-full max-h-[62vh] flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={selectedItem.image} 
                      alt={selectedItem.title} 
                      className="max-w-full max-h-[58vh] object-contain rounded-[2px] border border-cyan-500/30 shadow-[0_0_35px_rgba(34,211,238,0.15)]" 
                    />
                  </div>
                ) : (
                  <div className="text-center flex flex-col items-center">
                    <div className="w-16 h-16 md:w-24 md:h-24 border border-cyan-500/30 bg-navy-900/30 flex items-center justify-center rounded-sm mb-6 shadow-inner">
                      <div className="w-8 h-px bg-cyan-400/50" />
                    </div>
                    <h4 className="text-sm md:text-base font-mono tracking-widest text-gray-300 mb-2">VISUAL DOCUMENTATION PENDING</h4>
                    <p className="text-xs text-gray-400 max-w-xs font-light">
                      The verified engineering asset for this entry is currently awaiting integration into the archive.
                    </p>
                  </div>
                )}
                
                {/* Schematic styling for hardware modal */}
                {selectedItem.category === 'hardware' && !selectedItem.image && (
                   <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
                )}
              </div>

              {/* Metadata Panel */}
              <div className="p-6 md:p-8 bg-navy-950/90 border-t border-cyan-500/30 flex flex-col md:flex-row md:items-start justify-between gap-6 overflow-y-auto max-h-[38vh]">
                <div className="max-w-xl">
                  <h2 className="text-xl md:text-2xl text-white font-medium mb-2">{selectedItem.title}</h2>
                  
                  {/* Metadata Chips */}
                  <div className="flex flex-wrap items-center gap-2 mb-3 text-[10px] font-mono tracking-widest">
                    <span className="text-cyan-300 font-semibold px-2 py-0.5 rounded border border-cyan-500/40 bg-cyan-500/10">
                      {selectedItem.type}
                    </span>
                    {selectedItem.date && (
                      <span className="text-gray-300 border border-cyan-500/20 px-2 py-0.5 rounded bg-navy-900/60">
                        📅 {selectedItem.date}
                      </span>
                    )}
                    {selectedItem.organizer && (
                      <span className="text-cyan-400/90 border border-cyan-500/20 px-2 py-0.5 rounded bg-navy-900/60">
                        🏛️ {selectedItem.organizer}
                      </span>
                    )}
                    {selectedItem.location && (
                      <span className="text-gray-400 border border-navy-700 px-2 py-0.5 rounded bg-navy-900/40">
                        📍 {selectedItem.location}
                      </span>
                    )}
                  </div>

                  {/* Achievement Banner */}
                  {selectedItem.achievement && (
                    <div className="mb-4 p-3 rounded border border-cyan-400/40 bg-cyan-950/30 flex items-start gap-2.5">
                      <span className="text-cyan-400 font-mono text-sm leading-none mt-0.5">⚡</span>
                      <div>
                        <div className="text-[10px] font-mono text-cyan-300 tracking-wider uppercase font-semibold">Verified Achievement / Outcome</div>
                        <div className="text-xs text-gray-200 mt-0.5 font-light leading-relaxed">{selectedItem.achievement}</div>
                      </div>
                    </div>
                  )}

                  {selectedItem.description && (
                    <p className="text-sm text-gray-300 font-light leading-relaxed mb-4">
                      {selectedItem.description}
                    </p>
                  )}

                  {selectedItem.image && (
                    <a
                      href={selectedItem.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] font-mono tracking-widest text-cyan-300 hover:text-white border border-cyan-500/40 hover:border-cyan-400 px-3 py-1.5 rounded bg-cyan-500/10 hover:bg-cyan-500/20 transition-all duration-300"
                    >
                      OPEN FULL CERTIFICATE IN NEW TAB ↗
                    </a>
                  )}
                </div>
                
                {selectedItem.tags && selectedItem.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 md:justify-end md:max-w-[260px]">
                    {selectedItem.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-1 text-[9px] font-mono border border-cyan-500/30 bg-navy-900/80 text-cyan-300 rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
