import { DoodleBorder } from "../components/doodles";
import { Reveal, SectionHeader } from "../components/Shared";
import { Section } from "../components/Section";
import { education } from "../data/content";

export function Education() {
  return (
    <Section id="education">
      <SectionHeader num="05" label="EDUCATION" title="Academic record" note="where am I studying?" />
      <Reveal>
        <DoodleBorder seed={150} amp={1.8} className="bg-paper p-5 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <div>
              <p className="label-mono text-[0.75rem] font-bold text-accent">ACADEMIC RECORD</p>
              <p className="mt-2 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl xl:text-4xl">{education.school}</p>
              <p className="mt-1 font-bold lg:text-lg">
                {education.degree} · {education.field}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-12 gap-y-5">
                <div>
                  <p className="label-mono text-[0.75rem] text-ink2">YEARS</p>
                  <p className="label-mono mt-1 font-bold lg:text-base">
                    {education.from} <span className="text-accent">→</span> {education.to}
                  </p>
                </div>
                <div>
                  <p className="label-mono text-[0.75rem] text-ink2">CGPA</p>
                  <p className="label-mono mt-1 font-bold lg:text-base">{education.cgpa}</p>
                </div>
              </div>
            </div>
            <div className="lg:border-l-2 lg:border-dashed lg:border-ink/25 lg:pl-10">
              <p className="label-mono text-[0.75rem] text-ink2">RELEVANT COURSEWORK</p>
              <ul className="mt-2 grid gap-x-8 gap-y-1.5 text-[0.9688rem] sm:grid-cols-2 lg:text-base">
                {education.coursework.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span aria-hidden="true" className="text-accent">
                      →
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DoodleBorder>
      </Reveal>
    </Section>
  );
}
