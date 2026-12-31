"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, FolderGit2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projects, type ProjectCategory } from "@/data/profile";

const filters: ("All" | ProjectCategory)[] = ["All", "Backend", "Full-Stack", "AI / Research", "Freelance", "Frontend"];

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const featured = projects.filter((p) => p.featured && (filter === "All" || p.category === filter));
  const others = projects.filter((p) => !p.featured && (filter === "All" || p.category === filter));

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <SectionHeading
        eyebrow="Projects"
        title={<>Things I&apos;ve <span className="text-gradient">built</span></>}
        subtitle="A selection of backends, platforms and research I've worked on."
      />

      <div className="mb-8 flex flex-wrap justify-center gap-1.5 sm:mb-10 sm:gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`relative rounded-full px-3.5 py-2 text-sm transition-colors sm:px-4 ${filter === f ? "text-white" : "text-muted hover:text-white"}`}
          >
            {filter === f && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/10" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
            )}
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2 md:gap-6">
        <AnimatePresence mode="popLayout">
          {featured.map((p, i) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="flex h-full flex-col">
                <div className={`relative h-32 overflow-hidden bg-gradient-to-br sm:h-40 ${p.accent}`}>
                  <div className="bg-grid absolute inset-0 opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c1a] via-[#0b0c1a]/40 to-transparent" />
                  <motion.div
                    className="absolute -right-6 -top-6 h-36 w-36 rounded-full bg-white/20 blur-2xl"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-black/40 px-3 py-1 font-mono text-[11px] text-white/90 backdrop-blur">{p.category}</span>
                  {p.year && <span className="absolute right-5 top-5 rounded-full bg-black/40 px-3 py-1 font-mono text-[11px] text-white/80 backdrop-blur">{p.year}</span>}
                  <h3 className="absolute bottom-3 left-5 right-5 font-display text-xl font-bold sm:bottom-4 sm:left-6 sm:right-6 sm:text-2xl text-white drop-shadow-lg transition-transform duration-500 group-hover:translate-x-1">
                    {p.title}
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-sm leading-relaxed text-white/70">{p.description}</p>
                  {p.highlights && (
                    <ul className="mt-4 space-y-1.5">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-white/80">
                          <Check size={14} className="shrink-0 text-emerald-400" /> {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-md border border-white/[0.07] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-white/65">{t}</span>
                    ))}
                    <span className="ml-auto flex gap-2">
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code`} className="text-white/60 hover:text-white"><GithubIcon className="h-5 w-5" /></a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live site`} className="text-white/60 hover:text-white"><ArrowUpRight size={20} /></a>
                      )}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {others.length > 0 && (
        <>
          <h3 className="mb-6 mt-12 text-center font-display text-xl sm:mt-16 sm:text-2xl font-semibold text-white">Other noteworthy projects</h3>
          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {others.map((p, i) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  <SpotlightCard className="h-full p-5" glow="rgba(34,211,238,0.15)">
                    <div className="flex items-center justify-between">
                      <FolderGit2 className="h-7 w-7 text-cyan-300" />
                      {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code`} className="ml-auto mr-2"><GithubIcon className="h-[18px] w-[18px] text-white/60 hover:text-white" /></a>}
                      {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live site`}><ArrowUpRight size={18} className="text-white/60 hover:text-white" /></a>}
                    </div>
                    <h4 className="mt-4 font-display text-base font-semibold text-white">{p.title}</h4>
                    <p className="mt-2 text-sm text-muted">{p.description}</p>
                    <p className="mt-4 font-mono text-[11px] text-white/50">{p.tags.join(" · ")}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}

      {featured.length === 0 && others.length === 0 && <p className="text-center text-muted">No projects in this category yet.</p>}
    </section>
  );
}
