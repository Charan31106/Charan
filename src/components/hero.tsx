"use client";

import { motion, useReducedMotion } from "framer-motion";
import { personalInfo } from "@/data/socials";
import { FaGithub } from "react-icons/fa";
import { FileText, ArrowDownRight } from "lucide-react";
import { HeroSystemVisualization } from "./hero-visual";
import { openResumeModal } from "./resume-modal";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" as const },
    },
  };

  return (
    <section className="relative min-h-[88vh] flex flex-col justify-center overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
      {/* Subtle Ambient Dot Matrix Background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(rgba(56,189,248,0.12)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,#000_40%,transparent_100%)] opacity-35 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 xl:px-16 w-full relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left: Introduction */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-5 lg:gap-6 lg:col-span-5 relative z-10"
        >
          {/* Status Indicator */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 text-[10px] md:text-[11px] font-mono uppercase tracking-widest text-gray-400">
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 rounded-sm">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse motion-reduce:animate-none" />
              SYS.ONLINE
            </div>
            <span className="text-navy-600">/</span>
            <span className="text-gray-300">2ND-YEAR ECE @ VVCE</span>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="text-[clamp(2.85rem,5.4vw,5.25rem)] font-light tracking-tight text-white leading-[1.05]">
              {personalInfo.name}
            </h1>
            <p className="text-lg md:text-xl text-electric-blue font-light tracking-wide">
              {personalInfo.title}
            </p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-gray-300 max-w-lg font-light leading-relaxed border-l-2 border-cyan-400/50 pl-4"
          >
            {personalInfo.heroSubtitle}
          </motion.p>

          {/* Focus Areas as Technical Modules */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mt-1">
            <FocusModule label="HARDWARE" />
            <FocusModule label="SOFTWARE" />
            <FocusModule label="AI / EMBEDDED" />
            <FocusModule label="ROBOTICS" />
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#systems"
              className="group px-5 py-2.5 bg-cyan-400 text-navy-950 text-xs sm:text-sm font-mono tracking-wide hover:bg-cyan-300 transition-all rounded-sm font-semibold flex items-center gap-1.5 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
            >
              <span>Explore Systems</span>
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <button
              onClick={openResumeModal}
              className="px-5 py-2.5 bg-cyan-500/10 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400 hover:text-navy-950 text-xs sm:text-sm font-mono tracking-wide transition-all rounded-sm flex items-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.12)] cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume</span>
            </button>
            <a
              href="https://github.com/Charan31106"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 border border-navy-600/90 bg-navy-900/40 text-gray-300 text-xs sm:text-sm font-mono tracking-wide hover:text-white hover:border-cyan-400/40 transition-colors rounded-sm flex items-center gap-2"
            >
              <FaGithub className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Interactive 3D Hardware Workbench */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-7 w-full relative flex items-center justify-center mt-4 lg:mt-0"
        >
          <HeroSystemVisualization />
        </motion.div>
      </div>
    </section>
  );
}

function FocusModule({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-navy-900/70 border border-cyan-500/20 hover:border-cyan-400/45 rounded-sm transition-colors backdrop-blur-sm">
      <div className="w-1.5 h-1.5 bg-cyan-400/80 rounded-full" />
      <span className="text-[10px] font-mono text-gray-300 uppercase tracking-widest">{label}</span>
    </div>
  );
}
