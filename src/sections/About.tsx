import { DoodleStar } from "../components/doodles";
import { HorizontalFlow } from "../components/Bits";
import { Annot, Reveal, SectionHeader } from "../components/Shared";
import { Section } from "../components/Section";
import { currently } from "../data/content";

export function About() {
  return (
    <Section id="about">
      <SectionHeader num="01" label="ABOUT" title="Notes on me" note="who am I?" />

      <div className="grid gap-8 md:grid-cols-[1.05fr_1fr] md:gap-12">
        <Reveal className="space-y-5 text-[17px] leading-relaxed sm:text-lg lg:text-xl">
          <p>I’m Madhav, a B.Tech student who likes turning ideas into working software.</p>
          <p>
            Right now I’m spending most of my time with Java and Spring Boot, learning backend development and
            building full-stack applications around it.
          </p>
          <p>
            I’ve also worked with React and JavaScript during my internship at Tensorik, and I’m experimenting with
            AI-powered applications on the side.
          </p>
          <p>
            I’m still early in the journey, but I like learning by building, breaking things and shipping them.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            {currently.map((c) => (
              <div key={c.tag}>
                <p className="label-mono mb-2 flex items-center gap-2 text-[0.75rem] font-bold text-accent">
                  <DoodleStar size={13} /> {c.tag}
                </p>
                <ul className="space-y-1 text-[0.9688rem] leading-snug">
                  {c.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">
                        →
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Annot className="mt-6 -rotate-1">still figuring it out</Annot>
        </Reveal>
      </div>

      <Reveal className="mt-8 hidden flex-wrap sm:flex items-center gap-x-4 gap-y-2 border-t-2 border-dashed border-ink/25 pt-5">
        <HorizontalFlow steps={["IDEA", "BUILD", "SPRING BOOT", "API", "DATABASE", "SHIPPED ✓"]} caption="the loop" />
        <Annot className="-rotate-1 text-xl">← the loop</Annot>
      </Reveal>
    </Section>
  );
}
