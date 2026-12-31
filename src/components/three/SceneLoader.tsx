"use client";

import dynamic from "next/dynamic";
import { useMediaQuery, useReducedMotion, useWebGL } from "@/lib/hooks";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => <OrbFallback /> });

/** Pure-CSS orb, shown while the 3D scene loads, without WebGL, or with reduced motion. */
export function OrbFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden>
      <div className="absolute h-56 w-56 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400 opacity-80 blur-2xl sm:h-72 sm:w-72" />
      <div className="relative h-48 w-48 rounded-full bg-gradient-to-br from-violet-500 via-indigo-600 to-cyan-500 shadow-[0_0_120px_rgba(139,92,246,0.6)] sm:h-64 sm:w-64" />
      <div className="absolute h-72 w-72 rounded-full border border-violet-300/20 sm:h-96 sm:w-96" />
    </div>
  );
}

export default function SceneLoader() {
  const reduced = useReducedMotion();
  const isSmall = useMediaQuery("(max-width: 768px)");
  const webgl = useWebGL();

  if (!webgl || reduced) return <OrbFallback />;
  return <HeroScene lite={isSmall} />;
}
