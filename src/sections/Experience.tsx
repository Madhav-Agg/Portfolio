import { DoodleBorder } from "../components/doodles";
import { Reveal, SectionHeader, Tag } from "../components/Shared";
import { Section } from "../components/Section";
import { experience } from "../data/content";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader num="04" label="EXPERIENCE" title="Field notes" note="what have I worked on?" />

      <ol>
        {experience.map((e, i) => (
          <li key={e.company} className="relative grid gap-4 pl-9 sm:grid-cols-[170px_1fr] sm:gap-10 sm:pl-12">
            <svg
              aria-hidden="true"
              focusable="false"
              className="absolute left-0 top-0 h-full w-6 overflow-visible text-ink"
              preserveAspectRatio="none"
              viewBox="0 0 24 100"
            >
              <circle cx="12" cy="10" r="6" fill="rgb(var(--paper))" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="10" r="2" fill="rgb(var(--accent))" />
              <path
                d="M12 18 Q10 40 13 60 Q15 80 12 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="5 6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <Reveal>
              <p className="label-mono text-[0.75rem] font-bold text-accent">LOG_{String(i + 1).padStart(2, "0")}</p>
              <p className="label-mono mt-2 text-[0.75rem] text-ink2">
                {e.from} <span className="text-accent">→</span> {e.to}
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <DoodleBorder seed={130 + i} amp={1.8} className="bg-paper p-5 sm:p-7">
                <h3 className="label-mono text-[0.8125rem] font-bold">{e.role.toUpperCase()}</h3>
                <p className="mt-1 text-3xl font-extrabold tracking-tight">{e.company}</p>

                <div className="mt-5 lg:grid lg:grid-cols-[1fr_260px] lg:gap-10 xl:grid-cols-[1fr_320px]">
                  <ul className="space-y-2 text-[0.9688rem] leading-snug lg:text-base">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span aria-hidden="true" className="text-accent">
                          →
                        </span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 lg:mt-0 lg:border-l-2 lg:border-dashed lg:border-ink/25 lg:pl-8">
                    <p className="label-mono mb-2 text-[0.75rem] text-ink2">TECHNOLOGIES</p>
                    <ul aria-label="Technologies" className="flex flex-wrap gap-x-4 gap-y-2">
                      {e.tech.map((t) => (
                        <li key={t}>
                          <Tag>{t.toUpperCase()}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </DoodleBorder>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
