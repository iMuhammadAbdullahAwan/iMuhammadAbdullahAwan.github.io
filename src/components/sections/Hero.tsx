"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import SceneLoader from "@/components/three/SceneLoader";
import MagneticButton from "@/components/ui/MagneticButton";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient whitespace-nowrap"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  const nameWords = profile.name.split(" ");
  return (
    <section id="home" aria-label="Introduction" className="relative flex items-center pt-24 pb-6 sm:pt-28 lg:min-h-[100svh] lg:pt-24 lg:pb-10">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-4 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10 min-w-0">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to new opportunities
            </span>
          </motion.div>

          <motion.p variants={item} className="mt-6 font-mono text-sm text-cyan-300/90">
            Hi, I&apos;m
          </motion.p>
          <motion.h1 variants={item} className="mt-2 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {nameWords.slice(0, -1).join(" ")}{" "}
            <span className="text-gradient">{nameWords[nameWords.length - 1]}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-4 font-display text-xl font-medium text-white/90 sm:mt-5 sm:text-3xl">
            <RotatingRole />
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-4 flex items-start gap-2 text-sm text-muted">
            <MapPin size={15} className="mt-0.5 shrink-0 text-violet-400" /> {profile.location}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9">
            <MagneticButton href="#projects">
              View my work <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Let&apos;s talk
            </MagneticButton>
            <div className="flex items-center gap-2 sm:ml-1">
              {profile.contact.github && (
                <a href={profile.contact.github} target="_blank" rel="noopener noreferrer me" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:text-white">
                  <GithubIcon className="h-5 w-5" />
                </a>
              )}
              {profile.contact.x && (
                <a href={profile.contact.x} target="_blank" rel="noopener noreferrer me" aria-label="X (Twitter)" className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:text-white">
                  <XIcon className="h-4 w-4" />
                </a>
              )}
              {profile.contact.linkedin && (
                <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white/5 text-white/80 transition hover:-translate-y-0.5 hover:text-white">
                  <LinkedinIcon className="h-5 w-5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[300px] min-w-0 sm:h-[420px] lg:h-[560px]"
        >
          <SceneLoader />
          <FloatingChip className="left-1 top-6 sm:left-6 sm:top-10" delay={1.1} label="REST APIs" />
          <FloatingChip className="right-1 top-1/3 sm:right-4" delay={1.3} label="Next.js" />
          <FloatingChip className="bottom-6 left-6 sm:bottom-12 sm:left-14" delay={1.5} label="AI / LLMs" />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.8 }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
      >
        Scroll <ArrowDown size={14} />
      </motion.a>
    </section>
  );
}

function FloatingChip({ label, className, delay }: { label: string; className: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: [0, -10, 0] }}
      transition={{ opacity: { delay }, y: { delay, duration: 4, repeat: Infinity, ease: "easeInOut" } }}
      className={`pointer-events-none absolute rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] sm:px-3 sm:py-1.5 sm:text-xs text-white/80 shadow-lg backdrop-blur-md ${className}`}
    >
      <span className="mr-1.5 text-cyan-300">●</span>
      {label}
    </motion.div>
  );
}
