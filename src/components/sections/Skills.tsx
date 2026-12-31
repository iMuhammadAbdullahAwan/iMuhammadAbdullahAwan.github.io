import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { marquee, skillGroups } from "@/data/profile";

const glows = ["rgba(139,92,246,0.2)", "rgba(34,211,238,0.18)", "rgba(16,185,129,0.18)", "rgba(236,72,153,0.18)", "rgba(245,158,11,0.18)"];
const iconColors = ["text-violet-300 bg-violet-500/15", "text-cyan-300 bg-cyan-500/15", "text-emerald-300 bg-emerald-500/15", "text-pink-300 bg-pink-500/15", "text-amber-300 bg-amber-500/15"];

function Marquee({ reverse = false }: { reverse?: boolean }) {
  const items = [...marquee, ...marquee];
  return (
    <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className={`flex shrink-0 animate-marquee gap-3 py-2 ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {items.map((t, i) => (
          <span key={i} className="whitespace-nowrap rounded-full border border-border bg-white/[0.03] px-4 py-2 font-mono text-sm text-white/70">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Tech stack"
          title={<>Tools I use to <span className="text-gradient">ship</span></>}
          subtitle="From database schema to deployed UI, these are the technologies I reach for every day."
        />
      </div>
      <div className="mb-8 space-y-3 sm:mb-12" aria-hidden>
        <Marquee />
        <Marquee reverse />
      </div>
      <div className="mx-auto grid max-w-6xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.07} className={i === 0 ? "lg:row-span-1" : ""}>
            <SpotlightCard className="h-full p-5 sm:p-6" glow={glows[i % glows.length]}>
              <div className="flex items-center gap-3">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${iconColors[i % iconColors.length]}`}>
                  <Icon name={g.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{g.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1 text-sm text-white/80 transition-colors hover:border-white/20 hover:text-white">
                    {s}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
