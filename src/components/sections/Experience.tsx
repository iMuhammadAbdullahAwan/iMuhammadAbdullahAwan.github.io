"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { experience } from "@/data/profile";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
      <SectionHeading eyebrow="Experience" title={<>Where I&apos;ve <span className="text-gradient">worked</span></>} />
      <div ref={ref} className="relative">
        <div className="absolute left-[19px] top-2 h-full w-px bg-white/10 sm:left-1/2" />
        <motion.div
          className="absolute left-[19px] top-2 h-full w-px origin-top bg-gradient-to-b from-violet-500 via-fuchsia-500 to-cyan-400 sm:left-1/2"
          style={{ scaleY }}
        />
        <div className="space-y-8 sm:space-y-10">
          {experience.map((job, i) => {
            const right = i % 2 === 1;
            return (
              <div key={job.company + job.role} className="relative grid sm:grid-cols-2 sm:gap-12">
                <span className="absolute left-0 top-6 z-10 grid h-10 w-10 place-items-center rounded-full border border-violet-400/40 bg-[#0b0c1a] text-violet-300 shadow-[0_0_25px_rgba(139,92,246,0.5)] sm:left-1/2 sm:-translate-x-1/2">
                  <Briefcase size={16} />
                </span>
                <Reveal className={`pl-14 sm:pl-0 ${right ? "sm:col-start-2" : "sm:col-start-1 sm:text-right"}`} y={20}>
                  <SpotlightCard className="p-5 text-left sm:p-6">
                    <p className="font-mono text-xs text-cyan-300">{job.period}{job.place ? ` · ${job.place}` : ""}</p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white sm:text-xl">{job.role}</h3>
                    <p className="text-sm font-medium text-violet-300">{job.company}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/70">
                      {job.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.tags.map((t) => (
                        <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-white/60">{t}</span>
                      ))}
                    </div>
                  </SpotlightCard>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
