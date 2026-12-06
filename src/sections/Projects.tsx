import { useCallback, useState } from "react";
import { DoodleBorder } from "../components/doodles";
import { Corners, Nudge, SketchButton } from "../components/Bits";
import { CaseStudy } from "../components/CaseStudy";
import { FlowStrip, ProjectLinks } from "../components/ProjectParts";
import { Reveal, SectionHeader, Tag } from "../components/Shared";
import { Section } from "../components/Section";
import { projects, type Project } from "../data/content";

function Built({ items }: { items: string[] }) {
  return (
    <div>
      <p className="label-mono mb-2 text-[0.75rem] text-ink2">WHAT I BUILT</p>
      <ul className="space-y-1.5 text-[0.9688rem] leading-snug">
        {items.map((b) => (
          <li key={b} className="flex gap-2">
            <span aria-hidden="true" className="text-accent">
              →
            </span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TechRow({ tech }: { tech: string[] }) {
  return (
    <div>
      <p className="label-mono mb-2 text-[0.75rem] text-ink2">TECH STACK</p>
      <ul aria-label="Technologies" className="flex flex-wrap gap-x-4 gap-y-2">
        {tech.map((t) => (
          <li key={t}>
            <Tag>{t}</Tag>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Screenshot({ shot }: { shot: NonNullable<Project["screenshot"]> }) {
  return (
    <DoodleBorder seed={95} amp={2} className="mb-7 bg-paper2/40 p-2">
      <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" className="block w-full" />
    </DoodleBorder>
  );
}

function ProjectCard({ p, i, onOpen }: { p: Project; i: number; onOpen: (p: Project) => void }) {
  return (
    <Reveal delay={i * 0.06} className="h-full">
      <article className="draw-parent group h-full" aria-labelledby={`${p.slug}-name`}>
        <DoodleBorder
          seed={90 + i * 7}
          amp={2}
          redraw
          className={`tilt flex h-full flex-col bg-paper p-5 sm:p-8 ${i % 2 ? "tilt-b" : ""}`}
        >
          <Corners />
          <header className="mb-5">
            <p className="label-mono text-[0.75rem] font-bold text-accent">{p.id}</p>
          </header>

          {p.screenshot && <Screenshot shot={p.screenshot} />}

          <div className="mb-6 overflow-x-auto pb-1">
            <FlowStrip flow={p.flow} seed={100 + i * 10} />
          </div>

          <h3
            id={`${p.slug}-name`}
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {p.name}
          </h3>
          <p className="mt-2 max-w-2xl leading-relaxed text-ink2">{p.blurb}</p>

          <div className="mt-6 grid flex-1 content-start gap-6">
            <Built items={p.built} />
            <TechRow tech={p.tech} />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ProjectLinks project={p} />
            <SketchButton onClick={() => onOpen(p)} seed={610} ariaLabel={`Open ${p.name} case study`}>
              CASE STUDY <Nudge>→</Nudge>
            </SketchButton>
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-6 hidden -rotate-2 font-hand text-xl text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
            open the notebook page →
          </span>
        </DoodleBorder>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <Section id="projects">
      <SectionHeader num="03" label="PROJECTS" title="Things I’ve built" note="what am I building?" />

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} onOpen={setOpen} />
        ))}
      </div>

      <CaseStudy project={open} onClose={close} />
    </Section>
  );
}
