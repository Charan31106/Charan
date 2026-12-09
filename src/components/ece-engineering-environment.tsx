"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface StarNode {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: number;
}

export function ECEEngineeringEnvironment() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(-1000);
  const pointerY = useMotionValue(-1000);
  const smoothPointerX = useSpring(pointerX, { damping: 35, stiffness: 160, mass: 0.8 });
  const smoothPointerY = useSpring(pointerY, { damping: 35, stiffness: 160, mass: 0.8 });

  const { scrollYProgress } = useScroll();
  const auroraShift1 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const auroraShift2 = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const cursorSpotlight = useMotionTemplate`
    radial-gradient(
      680px circle at ${smoothPointerX}px ${smoothPointerY}px,
      rgba(34, 211, 238, 0.065),
      rgba(99, 102, 241, 0.03) 35%,
      transparent 72%
    )
  `;

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("mousemove", handlePointerMove);
  }, [pointerX, pointerY]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = width < 768 ? 42 : 76;
    const nodes: StarNode[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.3 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.18 - 0.06,
      radius: 0.7 + Math.random() * 1.6,
      alpha: 0.16 + Math.random() * 0.45,
      hue: Math.random() > 0.25 ? 192 : 252, // Cyan & Soft Violet hues
    }));

    let mx = -9999;
    let my = -9999;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx * n.z;
        n.y += n.vy * n.z;

        if (n.x < -12) n.x = width + 12;
        if (n.x > width + 12) n.x = -12;
        if (n.y < -12) n.y = height + 12;
        if (n.y > height + 12) n.y = -12;

        // Subtle interactive glow proximity to cursor
        const dx = mx - n.x;
        const dy = my - n.y;
        const dist = Math.hypot(dx, dy);
        const proximity = dist < 210 ? 1 - dist / 210 : 0;

        // Subtle gentle repulsion/parallax
        if (proximity > 0) {
          n.x -= (dx / (dist || 1)) * proximity * 0.35;
          n.y -= (dy / (dist || 1)) * proximity * 0.35;
        }

        const r = n.radius * (1 + proximity * 0.9);
        const a = Math.min(0.9, n.alpha + proximity * 0.45);

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${n.hue}, 90%, 72%, ${a})`;
        ctx.fill();

        if (proximity > 0.35) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${n.hue}, 90%, 65%, ${proximity * 0.14})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030714]">
      {/* Volumetric Parallax Aurora Pools */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : auroraShift1 }}
        className="absolute -top-[18%] -left-[10%] w-[75vw] h-[75vh] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.11)_0%,rgba(14,32,76,0.28)_45%,transparent_72%)] blur-2xl"
      />
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : auroraShift2 }}
        className="absolute top-[22%] -right-[14%] w-[70vw] h-[75vh] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.09)_0%,rgba(30,27,75,0.28)_48%,transparent_72%)] blur-2xl"
      />
      <div className="absolute bottom-[-18%] left-[12%] w-[75vw] h-[65vh] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(129,140,248,0.08)_0%,rgba(16,35,85,0.22)_50%,transparent_75%)] blur-2xl" />

      {/* Interactive Optical Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-80" />

      {/* Diffuse Ambient Cursor Studio Spotlight */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0"
          style={{ background: cursorSpotlight }}
        />
      )}

      {/* Ultra-Subtle Cinema Film Grain Overlay (Zero Gradient Banding) */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] mix-blend-overlay">
        <filter id="cinema-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cinema-grain)" />
      </svg>

      {/* Soft Edge Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(2,5,14,0.65)_100%)]" />
    </div>
  );
}
