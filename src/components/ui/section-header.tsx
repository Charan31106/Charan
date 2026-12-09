"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ number, title, subtitle, rightSlot, className }: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-10 md:mb-12", className)}
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <div className="flex items-center gap-3.5 mb-3">
            <span className="text-cyan-300 font-mono text-xs md:text-sm tracking-widest bg-white/[0.04] backdrop-blur-md border border-cyan-400/25 px-2.5 py-0.5 rounded-md">
              {number}
            </span>
            <h2 className="text-2xl md:text-4xl font-light tracking-tight bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent uppercase">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="text-gray-300/90 text-sm md:text-base max-w-2xl font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {rightSlot && (
          <div className="shrink-0">
            {rightSlot}
          </div>
        )}
      </div>
      <div className="h-px w-full bg-gradient-to-r from-cyan-400/35 via-white/10 to-transparent mt-7" />
    </motion.div>
  );
}
