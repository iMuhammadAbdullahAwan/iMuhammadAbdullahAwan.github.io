import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <Reveal className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-violet-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:mt-5 sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
