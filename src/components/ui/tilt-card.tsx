"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
  hoverScale?: number;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  style?: React.CSSProperties;
}

export function TiltCard({
  children,
  className,
  maxTilt = 7,
  glareOpacity = 0.16,
  hoverScale = 1.012,
  onClick,
  style,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Normalized cursor coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Percentage cursor coordinates (0% to 100%) for glare & rim light
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  // Silky spring physics for 3D orientation & smooth return-to-rest
  const springConfig = { damping: 24, stiffness: 220, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  // Smooth spring scale on hover
  const scaleTarget = useMotionValue(1);
  const smoothScale = useSpring(scaleTarget, { damping: 26, stiffness: 280, mass: 0.5 });

  // Soft interior glass sheen tracking cursor
  const glareBackground = useMotionTemplate`
    radial-gradient(
      420px circle at ${glareX}% ${glareY}%,
      rgba(34, 211, 238, ${glareOpacity}),
      rgba(56, 189, 248, 0.08) 28%,
      rgba(167, 139, 250, 0.03) 52%,
      transparent 75%
    )
  `;

  // Cursor-tracked perimeter rim highlight
  const rimHighlight = useMotionTemplate`
    radial-gradient(
      260px circle at ${glareX}% ${glareY}%,
      rgba(34, 211, 238, 0.45),
      transparent 70%
    )
  `;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width || 1;
    const height = rect.height || 1;

    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    mouseX.set(clientX / width - 0.5);
    mouseY.set(clientY / height - 0.5);

    glareX.set((clientX / width) * 100);
    glareY.set((clientY / height) * 100);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (!prefersReducedMotion) {
      scaleTarget.set(hoverScale);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    scaleTarget.set(1);
  };

  if (prefersReducedMotion) {
    return (
      <div
        ref={cardRef}
        onClick={onClick}
        style={style}
        className={cn("relative rounded-xl overflow-hidden", className)}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
        scale: smoothScale,
        willChange: "transform",
        ...style,
      }}
      className={cn(
        "group relative rounded-xl overflow-hidden transition-shadow duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
        isHovered
          ? "shadow-[0_26px_54px_rgba(2,8,24,0.88),0_0_32px_rgba(34,211,238,0.16),inset_0_1px_0_rgba(255,255,255,0.12)]"
          : "shadow-[0_10px_28px_rgba(2,8,24,0.5),inset_0_1px_0_rgba(255,255,255,0.06)]",
        className
      )}
    >
      {/* Subtle Cursor-Tracked Specular Border Rim */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: rimHighlight,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Soft Ambient Radial Glass Shimmer Layer */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 mix-blend-screen"
        style={{
          opacity: isHovered ? 1 : 0,
          background: glareBackground,
        }}
      />

      {/* Card Body with 3D Preserved Depth */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between [transform:translateZ(12px)] [transform-style:preserve-3d]">
        {children}
      </div>
    </motion.div>
  );
}
