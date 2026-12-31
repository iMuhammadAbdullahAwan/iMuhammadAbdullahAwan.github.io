import { Award, BadgeCheck, FileText, GraduationCap, Languages, Trophy } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { awards, certifications, education, profile, research, researchInterests } from "@/data/profile";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <SectionHeading eyebrow="Education & growth" title={<>Education, <span className="text-gradient">research</span> & awards</>} />
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:row-span-2">
          <SpotlightCard className="h-full p-6 sm:p-7">
            <GraduationCap className="h-8 w-8 text-violet-300" />
            <h3 className="mt-4 font-display text-xl font-semibold text-white">Education</h3>
            <ol className="relative mt-5 space-y-6 border-l border-white/10 pl-5">
              {education.map((e) => (
                <li key={e.degree} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
                  <p className="font-mono text-xs text-cyan-300">{e.period}</p>
                  <p className="mt-1 font-display text-lg font-semibold leading-snug text-white">{e.degree}</p>
                  <p className="text-sm text-violet-300">{e.school}</p>
                  {e.note && <p className="mt-2 text-sm leading-relaxed text-muted">{e.note}</p>}
                </li>
              ))}
            </ol>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-2">
          <SpotlightCard className="h-full p-6 sm:p-7" glow="rgba(245,158,11,0.16)">
            <Award className="h-8 w-8 text-amber-300" />
            <h3 className="mt-4 font-display text-xl font-semibold text-white">Certifications</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5 transition hover:border-amber-300/40 hover:bg-white/[0.06]"
                  >
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                    <span className="min-w-0">
                      <span className="block font-medium leading-snug text-white/90">{c.title}</span>
                      <span className="mt-1 block text-xs text-muted">
                        {c.issuer} · {c.date} · <span className="text-amber-200/80 group-hover:underline">Verify</span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.12}>
          <SpotlightCard className="h-full p-6 sm:p-7" glow="rgba(236,72,153,0.16)">
            <FileText className="h-8 w-8 text-pink-300" />
            <h3 className="mt-4 font-display text-xl font-semibold text-white">Research</h3>
            <ul className="mt-4 space-y-4">
              {research.map((r) => (
                <li key={r.title}>
                  {"href" in r && r.href ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="font-medium text-white/90 underline decoration-white/20 underline-offset-4 hover:decoration-cyan-300">{r.title}</a>
                  ) : (
                    <p className="font-medium text-white/90">{r.title}</p>
                  )}
                  <p className="mt-1 text-sm text-muted">{r.kind}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {researchInterests.map((t) => (
                <span key={t} className="rounded-md bg-pink-400/10 px-2 py-0.5 text-xs text-pink-200/90">{t}</span>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.16}>
          <SpotlightCard className="h-full p-6 sm:p-7" glow="rgba(34,211,238,0.16)">
            <Trophy className="h-8 w-8 text-cyan-300" />
            <h3 className="mt-4 font-display text-xl font-semibold text-white">Awards & scholarships</h3>
            <ul className="mt-4 space-y-4">
              {awards.map((a) => (
                <li key={a.title}>
                  <p className="font-mono text-xs text-cyan-300">{a.date}</p>
                  <p className="mt-1 font-medium leading-snug text-white/90">{a.title}</p>
                  <p className="text-sm text-muted">{a.issuer}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-2 border-t border-white/10 pt-5">
              <Languages className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
              <p className="text-sm text-muted">{profile.languages.join(" · ")}</p>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
