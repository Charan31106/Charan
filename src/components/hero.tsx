"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { personalInfo } from "@/data/socials";
import { FaGithub } from "react-icons/fa";
import { FileText, ArrowDownRight, ChevronDown } from "lucide-react";
import { HeroSystemVisualization } from "./hero-visual";
import { openResumeModal } from "./resume-modal";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const heroScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.95]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const boardParallaxY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20"
    >
      {/* Dramatic Hero Key Light Behind Stage */}
      <div className="absolute top-[15%] right-[5%] w-[45vw] h-[50vh] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.14)_0%,rgba(59,130,246,0.06)_45%,transparent_75%)] blur-3xl pointer-events-none" />

      <motion.div
        style={{
          opacity: prefersReducedMotion ? 1 : heroOpacity,
          scale: prefersReducedMotion ? 1 : heroScale,
        }}
        className="max-w-[1320px] mx-auto px-6 md:px-12 xl:px-16 w-full relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      >
        {/* Left: Cinematic Typography & Actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ y: prefersReducedMotion ? 0 : textParallaxY }}
          className="flex flex-col gap-5 lg:gap-6 lg:col-span-5 relative z-10"
        >
          {/* Ambient Status Pill */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.2em] text-gray-400">
            <div className="flex items-center gap-2 px-3 py-1 bg-white/[0.04] backdrop-blur-xl text-emerald-300 border border-emerald-400/25 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.12)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>SYS.ONLINE</span>
            </div>
            <span className="text-white/20">/</span>
            <span className="text-gray-300 tracking-[0.16em]">2ND-YEAR ECE @ VVCE</span>
          </motion.div>

          {/* Masked Cinematic Title */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="text-[clamp(3rem,5.6vw,5.4rem)] font-light tracking-[-0.03em] leading-[1.02] bg-gradient-to-br from-white via-white to-cyan-200/75 bg-clip-text text-transparent">
              {personalInfo.name}
            </h1>
            <p className="text-lg md:text-xl text-cyan-300/90 font-light tracking-wide">
              {personalInfo.title}
            </p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-gray-300/90 max-w-lg font-light leading-relaxed border-l-2 border-cyan-400/45 pl-4"
          >
            {personalInfo.heroSubtitle}
          </motion.p>

          {/* Smoked Glass Discipline Chips */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mt-1">
            <FocusModule label="HARDWARE" />
            <FocusModule label="SOFTWARE" />
            <FocusModule label="AI / EMBEDDED" />
            <FocusModule label="ROBOTICS" />
          </motion.div>

          {/* Cinematic CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#systems"
              className="group px-5 py-3 bg-gradient-to-r from-cyan-400 to-sky-400 text-[#030714] text-xs sm:text-sm font-mono tracking-wide hover:from-cyan-300 hover:to-sky-300 transition-all rounded-lg font-semibold flex items-center gap-2 shadow-[0_8px_30px_rgba(34,211,238,0.28)]"
            >
              <span>Explore Systems</span>
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <button
              onClick={openResumeModal}
              className="px-5 py-3 bg-white/[0.04] backdrop-blur-xl border border-cyan-400/35 text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300/70 text-xs sm:text-sm font-mono tracking-wide transition-all rounded-lg flex items-center gap-2 shadow-[0_8px_24px_rgba(2,8,24,0.45)] cursor-pointer"
            >
              <FileText className="w-4 h-4 text-cyan-300" />
              <span>View Resume</span>
            </button>
            <a
              href="https://github.com/Charan31106"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 border border-white/12 bg-white/[0.03] backdrop-blur-xl text-gray-300 text-xs sm:text-sm font-mono tracking-wide hover:text-white hover:border-white/30 transition-all rounded-lg flex items-center gap-2"
            >
              <FaGithub className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Floating 3D Spatial Hardware Workbench */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.96, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: prefersReducedMotion ? 0 : boardParallaxY }}
          className="lg:col-span-7 w-full relative flex items-center justify-center mt-4 lg:mt-0"
        >
          <HeroSystemVisualization />
        </motion.div>
      </motion.div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#systems"
        aria-label="Scroll to systems"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="hidden md:flex flex-col items-center gap-1.5 absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-mono tracking-[0.25em] text-gray-400 hover:text-cyan-300 transition-colors"
      >
        <span>SCROLL</span>
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={14} className="text-cyan-400" />
        </motion.div>
      </motion.a>
    </section>
  );
}

function FocusModule({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 rounded-full transition-colors backdrop-blur-md">
      <div className="w-1.5 h-1.5 bg-cyan-400/80 rounded-full shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
      <span className="text-[10px] font-mono text-gray-300 uppercase tracking-widest">{label}</span>
    </div>
  );
}
