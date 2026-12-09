"use client";

export function ECEEngineeringEnvironment() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle Ambient Dot Matrix Mask (Fading Smoothly Towards Edges) */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(56,189,248,0.08)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_25%,transparent_100%)] opacity-45" />

      {/* Deep Midnight Navy Ambient Atmospheric Pools */}
      <div className="absolute top-[-8%] left-[-6%] w-[65vw] h-[65vh] bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.07)_0%,rgba(14,32,76,0.32)_45%,transparent_75%)] mix-blend-screen" />
      <div className="absolute top-[28%] right-[-10%] w-[70vw] h-[70vh] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.08)_0%,rgba(18,40,94,0.28)_50%,transparent_75%)] mix-blend-screen" />
      <div className="absolute top-[58%] left-[-8%] w-[65vw] h-[65vh] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.06)_0%,rgba(16,35,85,0.22)_50%,transparent_75%)] mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[10%] w-[75vw] h-[65vh] bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.06)_0%,rgba(20,45,105,0.25)_50%,transparent_75%)] mix-blend-screen" />
    </div>
  );
}
