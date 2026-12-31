import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { services } from "@/data/profile";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <SectionHeading eyebrow="What I do" title={<>How I can <span className="text-gradient">help</span></>} />
      <div className="grid gap-5 md:grid-cols-6">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
            <SpotlightCard className="h-full p-6 sm:p-7">
              <span className="font-mono text-xs text-white/30">0{i + 1}</span>
              <div className="mt-3 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-600/30 to-cyan-500/20 text-white ring-1 ring-white/10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon name={s.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
