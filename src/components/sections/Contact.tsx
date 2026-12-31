import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { GithubIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/components/ui/BrandIcons";
import { profile, whatsappLink } from "@/data/profile";

export default function Contact() {
  const { whatsapp, whatsappDisplay, email, linkedin, github, x } = profile.contact;
  const links = [
    whatsapp && { href: whatsappLink(), label: "WhatsApp", value: whatsappDisplay, icon: <WhatsappIcon className="h-5 w-5" /> },
    email && { href: `mailto:${email}`, label: "Email", value: email, icon: <Mail className="h-5 w-5" /> },
    linkedin && { href: linkedin, label: "LinkedIn", value: linkedin.replace(/^https:\/\/(www\.)?/, ""), icon: <LinkedinIcon className="h-5 w-5" /> },
    github && { href: github, label: "GitHub", value: github.replace("https://", ""), icon: <GithubIcon className="h-5 w-5" /> },
    x && { href: x, label: "X (Twitter)", value: x.replace("https://", ""), icon: <XIcon className="h-4 w-4" /> },
  ].filter(Boolean) as { href: string; label: string; value: string; icon: React.ReactNode }[];

  const primary = whatsapp ? whatsappLink() : email ? `mailto:${email}` : linkedin || github;

  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <Reveal>
        <div className="border-glow relative overflow-hidden rounded-3xl bg-[#0b0c1a]/80 px-5 py-12 text-center sm:rounded-[2rem] sm:px-16 sm:py-16">
          <div aria-hidden className="absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-violet-600/30 blur-[100px]" />
          <span className="relative font-mono text-xs uppercase tracking-[0.25em] text-cyan-300">Get in touch</span>
          <h2 className="relative mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
            Let&apos;s build something <span className="text-gradient">great</span> together
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-muted">
            I&apos;m open to full-time roles, freelance projects and collaborations on backend systems, full-stack apps and AI.
          </p>
          <div className="relative mt-9 flex justify-center">
            <MagneticButton href={primary} external>
              {whatsapp && <WhatsappIcon className="h-4 w-4" />} Say hello <ArrowUpRight size={16} />
            </MagneticButton>
          </div>
          <div className="relative mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer me"
                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-white/[0.03] p-4 text-left transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06] sm:gap-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-white">{l.icon}</span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{l.label}</span>
                  <span className="block truncate text-sm font-medium text-white">{l.value}</span>
                </span>
                <ArrowUpRight size={16} className="ml-auto shrink-0 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
