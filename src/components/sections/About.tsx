import { Code2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <SectionHeading eyebrow="About me" title={<>Engineering the <span className="text-gradient">backbone</span> of great products</>} />
      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          <SpotlightCard tilt={false} className="h-full p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
                <Code2 size={22} />
              </span>
              <h3 className="font-display text-xl font-semibold text-white">Who I am</h3>
            </div>
            <div className="space-y-4 text-[15px] leading-relaxed text-white/75">
              {profile.about.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-6 border-l-2 border-violet-400/60 pl-4 font-display text-lg italic leading-snug text-white sm:text-xl">
              &ldquo;{profile.quote}&rdquo;
            </blockquote>
          </SpotlightCard>
        </Reveal>

        <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">
          {profile.facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08}>
              <SpotlightCard className="h-full p-4 sm:p-5" glow="rgba(34,211,238,0.16)">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted">{f.label}</p>
                <p className="mt-2 font-display text-[15px] font-semibold leading-snug text-white sm:text-lg">{f.value}</p>
              </SpotlightCard>
            </Reveal>
          ))}
          <Reveal delay={0.35} className="col-span-2">
            <div className="border-glow overflow-hidden rounded-2xl bg-[#0b0c1a]/80 p-4 font-mono text-[12px] leading-6 [overflow-wrap:anywhere] sm:p-5 sm:text-[13px]">
              <p className="text-white/40">{"// what I care about"}</p>
              <p>
                <span className="text-fuchsia-400">const</span> <span className="text-cyan-300">principles</span> = [
              </p>
              <p className="pl-4 -indent-0 text-emerald-300 sm:pl-5">&quot;understand the problem first&quot;,</p>
              <p className="pl-4 -indent-0 text-emerald-300 sm:pl-5">&quot;secure, scalable backends&quot;,</p>
              <p className="pl-4 -indent-0 text-emerald-300 sm:pl-5">&quot;responsive, fast frontends&quot;,</p>
              <p className="pl-4 -indent-0 text-emerald-300 sm:pl-5">&quot;test before you ship&quot;,</p>
              <p>];</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
