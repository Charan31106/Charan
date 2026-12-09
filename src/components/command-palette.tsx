"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  ArrowRight,
  FileText,
  Mail,
  Copy,
  Check,
  Layers,
  Cpu,
  Compass,
  Award,
  Activity,
  ExternalLink,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { projects } from "@/data/projects";
import { socials } from "@/data/socials";
import { openResumeModal } from "./resume-modal";
import { cn } from "@/lib/utils";

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  }
}

interface ActionItem {
  id: string;
  group: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setQuery("");
      setSelectedIndex(0);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setSelectedIndex(0);
          }
          return next;
        });
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("open-command-palette", handleOpen);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("open-command-palette", handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const items = useMemo<ActionItem[]>(() => {
    const scrollTo = (id: string) => {
      setIsOpen(false);
      setTimeout(() => {
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    };

    const quickActions: ActionItem[] = [
      {
        id: "action-resume",
        group: "Actions",
        label: "View Executive Resume / PDF",
        sublabel: "Inspect credentials, skills & print/save as PDF",
        icon: <FileText size={15} className="text-cyan-400" />,
        onSelect: () => {
          setIsOpen(false);
          setTimeout(openResumeModal, 80);
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: copied ? "Email Copied to Clipboard!" : `Copy Email (${socials.email})`,
        sublabel: "Quick copy direct contact address",
        icon: copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} className="text-cyan-400" />,
        onSelect: () => {
          navigator.clipboard.writeText(socials.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "action-github",
        group: "Links",
        label: "Open GitHub (@Charan31106)",
        sublabel: "View open-source firmware & engineering code",
        icon: <FaGithub size={15} className="text-cyan-400" />,
        onSelect: () => {
          window.open(socials.github, "_blank", "noopener,noreferrer");
          setIsOpen(false);
        },
      },
      {
        id: "action-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        sublabel: "Connect for collaborations & opportunities",
        icon: <FaLinkedin size={15} className="text-cyan-400" />,
        onSelect: () => {
          window.open(socials.linkedin, "_blank", "noopener,noreferrer");
          setIsOpen(false);
        },
      },
    ];

    const navSections: ActionItem[] = [
      { id: "nav-1", group: "Sections", label: "01 // Systems I've Built", sublabel: "Explore 9 deployed software & hardware systems", icon: <Layers size={15} className="text-sky-400" />, onSelect: () => scrollTo("#systems") },
      { id: "nav-2", group: "Sections", label: "02 // Engineering Lab", sublabel: "Interactive 5-stage cyber-physical simulator", icon: <Cpu size={15} className="text-sky-400" />, onSelect: () => scrollTo("#lab") },
      { id: "nav-3", group: "Sections", label: "03 // Engineering Journey", sublabel: "5-phase technical progression", icon: <Compass size={15} className="text-sky-400" />, onSelect: () => scrollTo("#journey") },
      { id: "nav-4", group: "Sections", label: "04 // Beyond Building", sublabel: "Verified hackathons & certificates", icon: <Award size={15} className="text-sky-400" />, onSelect: () => scrollTo("#beyond") },
      { id: "nav-5", group: "Sections", label: "05 // Currently Building", sublabel: "Active robotics, TinyML & telemetry work", icon: <Activity size={15} className="text-sky-400" />, onSelect: () => scrollTo("#currently-building") },
      { id: "nav-6", group: "Sections", label: "06 // Get In Touch", sublabel: "Direct email, GitHub & LinkedIn", icon: <Mail size={15} className="text-sky-400" />, onSelect: () => scrollTo("#contact") },
    ];

    const projectItems: ActionItem[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: p.title,
      sublabel: `${p.subtitle} • ${p.technologies.slice(0, 3).join(", ")}`,
      icon: <ExternalLink size={14} className="text-violet-400" />,
      onSelect: () => {
        if (p.live) {
          window.open(p.live, "_blank", "noopener,noreferrer");
          setIsOpen(false);
        } else {
          scrollTo("#systems");
        }
      },
    }));

    return [...quickActions, ...navSections, ...projectItems];
  }, [copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.sublabel.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].onSelect();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#02050f]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl bg-[#060d20]/95 border border-white/15 rounded-xl shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(34,211,238,0.12)] backdrop-blur-2xl overflow-hidden z-10"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search size={16} className="text-cyan-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to project, section, resume, or action..."
                className="w-full bg-transparent text-sm text-white placeholder-gray-400 focus:outline-none font-mono"
              />
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-gray-400 hover:text-white rounded transition-colors cursor-pointer"
                aria-label="Close command palette"
              >
                <X size={15} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-gray-400">
                  No matching commands or projects found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.onSelect}
                      className={cn(
                        "w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer",
                        isActive
                          ? "bg-cyan-500/15 border border-cyan-400/35 text-white"
                          : "border border-transparent text-gray-300 hover:bg-white/[0.04]"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-md bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-medium truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] font-mono text-gray-400 truncate">
                            {item.sublabel}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-gray-500 hidden sm:inline">
                          {item.group}
                        </span>
                        <ArrowRight size={13} className={cn("transition-transform", isActive ? "text-cyan-300 translate-x-0.5" : "text-gray-600")} />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-[10px] font-mono text-gray-400">
              <span>↑↓ navigate • ↵ execute • esc close</span>
              <span className="text-cyan-400/80">CHARAN C // STUDIO</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
