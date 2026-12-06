import { DoodleArrow, DoodleBorder } from "../components/doodles";
import { Annot, Reveal, SectionHeader } from "../components/Shared";
import { Section } from "../components/Section";
import { skillGroups } from "../data/content";

function Chain({ label, nodes, seed }: { label: string; nodes: string[]; seed: number }) {
  return (
    <div>
      <p className="label-mono mb-2 text-[0.75rem] font-bold text-accent">// {label}</p>
      <ol className="flex flex-wrap items-center gap-y-2">
        {nodes.map((n, i) => (
          <li key={n} className="flex items-center">
            <DoodleBorder seed={seed + i} amp={1.3} className="bg-paper">
              <span className="label-mono block px-2.5 py-1.5 text-[0.75rem] font-bold">{n}</span>
            </DoodleBorder>
            {i < nodes.length - 1 && <DoodleArrow length={30} curve={-3} className="mx-0.5 text-accent" />}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Rough sketch: front-end and back-end meet at the API, back-end ends in data. */
function DevDirection() {
  return (
    <Reveal className="mb-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <Chain label="FRONT-END" nodes={["HTML", "CSS", "JAVASCRIPT", "REACT"]} seed={400} />

        <div aria-hidden="true" className="flex items-center gap-2 text-accent lg:flex-col">
          <DoodleArrow length={44} curve={-5} className="rotate-90 lg:rotate-0" />
          <span className="label-mono text-[0.75rem] text-ink2">talks to</span>
          <DoodleArrow length={44} curve={-5} dir="left" className="-rotate-90 lg:rotate-180" />
        </div>

        <div className="space-y-6">
          <Chain label="BACK-END" nodes={["JAVA", "SPRING", "SPRING BOOT", "REST API"]} seed={410} />
          <div>
            <p className="label-mono mb-2 text-[0.75rem] font-bold text-accent">// DATA</p>
            <div className="flex items-center">
              <DoodleArrow length={30} dir="down" curve={3} className="mr-2 text-accent" />
              <DoodleBorder seed={420} amp={1.3} className="bg-paper">
                <span className="label-mono block px-2.5 py-1.5 text-[0.75rem] font-bold">MYSQL</span>
              </DoodleBorder>
            </div>
          </div>
        </div>
      </div>
      <Annot className="mt-4">my direction: backend first, UI around it →</Annot>
    </Reveal>
  );
}

const byId = Object.fromEntries(skillGroups.map((g) => [g.id, g]));
/** Columns balance item counts so no card is stretched into empty space. */
const columns = [["lang", "db"], ["back"], ["tools", "fund"]];

function SkillCard({ g, i, wide = false }: { g: (typeof skillGroups)[number]; i: number; wide?: boolean }) {
  return (
    <DoodleBorder
      seed={430 + i}
      redraw
      dashed={g.learning}
      stroke={g.learning ? "text-accent" : "text-ink"}
      className={`draw-parent h-full ${g.learning ? "bg-paper" : "bg-paper2/40"}`}
    >
      <div className="p-4">
        <p className={`label-mono mb-3 text-[0.75rem] font-bold ${g.learning ? "text-accent" : "text-ink2"}`}>
          {g.learning ? "↗ " : ""}
          {g.label.toUpperCase()}
        </p>
        <ul className={wide ? "grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-flow-col lg:grid-cols-3 lg:grid-rows-2" : "space-y-1.5"}>
          {g.items.map((it) => (
            <li key={it} className="flex gap-2 text-[0.9688rem]">
              <span aria-hidden="true" className="text-accent">
                {g.learning ? "↗" : "→"}
              </span>
              <span className={g.learning ? "italic" : ""}>{it}</span>
            </li>
          ))}
        </ul>
        {g.learning && <p className="mt-3 font-hand text-xl text-accent">not an expert yet!</p>}
      </div>
    </DoodleBorder>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader num="02" label="SKILLS" title="Tech diagram" note="what I work with — and what I’m learning" />

      <DevDirection />

      <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {columns.map((ids, c) => (
          <div
            key={ids.join()}
            className={`grid content-start gap-5 ${c === columns.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
          >
            {ids.map((id, r) => {
              const g = byId[id];
              return (
                <Reveal key={id} delay={(c * 2 + r) * 0.04}>
                  <SkillCard g={g} i={skillGroups.indexOf(g)} />
                </Reveal>
              );
            })}
          </div>
        ))}
        <Reveal delay={0.16} className="sm:col-span-2 lg:col-span-3">
          <SkillCard g={byId.learn} i={skillGroups.indexOf(byId.learn)} wide />
        </Reveal>
      </div>
    </Section>
  );
}
