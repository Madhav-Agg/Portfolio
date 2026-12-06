import { DoodleBorder, DoodleCheck } from "../components/doodles";
import { Nudge, SketchButton } from "../components/Bits";
import { Reveal, SectionHeader } from "../components/Shared";
import { Section } from "../components/Section";
import { achievements } from "../data/content";

export function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeader num="06" label="ACHIEVEMENTS" title="Stamps earned" note="what have I accomplished?" />
      <div className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-6">
        {achievements.map((a, i) => (
          <Reveal key={a.id} delay={i * 0.06} className={`h-full ${a.lead ? "lg:col-span-3" : "lg:col-span-2"} ${!a.lead && i === achievements.length - 1 ? "sm:col-span-2" : ""}`}>
            <DoodleBorder
              seed={160 + i * 3}
              amp={2}
              redraw
              className={`draw-parent tilt flex h-full flex-col bg-paper p-5 sm:p-6 ${i % 2 ? "tilt-b" : ""}`}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="label-mono text-[0.75rem] font-bold text-accent">{a.id}</p>
                  {a.tag && (
                    <span className="label-mono -rotate-2 border-2 border-dashed border-accent px-1.5 py-0.5 text-[0.75rem] font-bold text-accent">
                      {a.tag}
                    </span>
                  )}
                </div>
                <DoodleCheck className="text-accent" />
              </div>

              {a.stat && (
                <p className="mb-3 flex flex-wrap items-baseline gap-x-3">
                  <span className="text-6xl font-extrabold leading-none tracking-tight text-accent sm:text-7xl">{a.stat.value}</span>
                  <span className="label-mono text-[0.75rem] font-bold text-ink2">{a.stat.label}</span>
                </p>
              )}

              <h3 className="text-xl font-extrabold leading-snug tracking-tight">{a.title}</h3>
              <p className="label-mono mt-1 text-[0.75rem] text-ink2">{a.where.toUpperCase()}</p>
              <p className="mt-4 flex-1 text-[0.9688rem] leading-relaxed text-ink2">{a.body}</p>

              {a.link?.href && (
                <div className="mt-5">
                  <SketchButton href={a.link.href} external seed={170 + i} ariaLabel={a.link.label}>
                    {a.link.label} <Nudge>↗</Nudge>
                  </SketchButton>
                </div>
              )}
            </DoodleBorder>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
