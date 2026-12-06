import { FileText, Github, Linkedin, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { DoodleArrow, DoodleBorder, DoodleCircle } from "../components/doodles";
import { HorizontalFlow } from "../components/Bits";
import { Annot, Reveal, SectionHeader } from "../components/Shared";
import { Section } from "../components/Section";
import { lookingFor, profile } from "../data/content";

const links: { label: string; value: string; href: string; icon: ReactNode; external?: boolean }[] = [
  { label: "EMAIL", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={18} /> },
  { label: "LINKEDIN", value: profile.linkedinLabel, href: profile.linkedin, icon: <Linkedin size={18} />, external: true },
  { label: "GITHUB", value: `@${profile.githubHandle}`, href: profile.github, icon: <Github size={18} />, external: true },
  { label: "RESUME", value: "Open PDF", href: profile.resume, icon: <FileText size={18} />, external: true },
];

export function Contact() {
  return (
    <Section id="contact" className="pb-14">
      <SectionHeader num="07" label="CONTACT" title="Last page" note="what can we build next?" />

      <Reveal>
        <p className="mb-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Let’s <DoodleCircle>build</DoodleCircle> something.
        </p>
      </Reveal>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <ul className="grid grid-cols-[minmax(0,1fr)] content-start gap-3.5">
          {links.map((l, i) => (
            <li key={l.label}>
              <Reveal delay={i * 0.05}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="press draw-parent group flex items-center gap-3"
                  aria-label={`${l.label}: ${l.value}`}
                >
                  <DoodleArrow length={44} curve={i % 2 ? 6 : -6} dashed marchOnHover className="arrow-go hidden text-accent sm:block" />
                  <DoodleBorder seed={180 + i} redraw className="contact-row min-w-0 flex-1 bg-paper">
                    <span className="flex items-center gap-3 px-4 py-3.5">
                      <span aria-hidden="true" className="contact-icon text-accent">
                        {l.icon}
                      </span>
                      <span className="label-mono w-[78px] shrink-0 text-[0.75rem] font-bold">{l.label}</span>
                      <span className="min-w-0 break-all text-[0.8125rem] leading-snug sm:truncate sm:break-normal sm:text-base">{l.value}</span>
                      <span aria-hidden="true" className="nudge ml-auto pl-2 text-accent">
                        {l.external ? "↗" : "→"}
                      </span>
                    </span>
                  </DoodleBorder>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <p className="label-mono mb-3 text-[0.75rem] font-bold text-accent">CURRENTLY LOOKING FOR</p>
          <ul className="space-y-2 text-[16px]">
            {lookingFor.map((t) => (
              <li key={t} className="flex gap-2">
                <span aria-hidden="true" className="text-accent">
                  →
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-8 hidden border-t-2 border-dashed border-ink/25 pt-5 sm:block">
        <HorizontalFlow steps={["USER", "REACT", "REST API", "SPRING BOOT", "MYSQL"]} caption="where I want to be strong" seed={320} />
        <Annot className="mt-2 text-xl">↑ where I want to be strong</Annot>
      </Reveal>
    </Section>
  );
}
