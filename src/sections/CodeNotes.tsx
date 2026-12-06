import { useState } from "react";
import { DoodleBorder } from "../components/doodles";
import { Nudge, SketchButton } from "../components/Bits";
import { Terminal } from "../components/Terminal";
import { Reveal } from "../components/Shared";
import { GUTTER, WRAP } from "../lib/layout";
import { profile } from "../data/content";

/** Small GitHub note + a tiny terminal. Sits between Achievements and Contact. */
export function CodeNotes() {
  const [chartOk, setChartOk] = useState(true);
  return (
    <section aria-label="Code and terminal" className={`${GUTTER} pb-2 pt-2`}>
      <div className={`${WRAP} grid gap-8 lg:grid-cols-2`}>
        <Reveal className="min-w-0">
          <p className="label-mono mb-3 text-[0.75rem] font-bold text-accent">// OPEN SOURCE / CODE</p>
          <DoodleBorder seed={710} amp={1.8} className="bg-paper p-5">
            <p className="label-mono text-[0.75rem] text-ink2">GITHUB</p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight">@{profile.githubHandle}</p>
            {chartOk && (
              <div className="mt-4 overflow-hidden opacity-80">
                <img
                  src={`https://ghchart.rshah.org/d8452b/${profile.githubHandle}`}
                  alt={`GitHub contribution activity for ${profile.githubHandle}`}
                  loading="lazy"
                  decoding="async"
                  onError={() => setChartOk(false)}
                  className="block h-auto w-full min-w-[520px] max-w-none"
                  style={{ maxHeight: 110, objectFit: "cover", objectPosition: "left" }}
                />
              </div>
            )}
            <div className="mt-5">
              <SketchButton href={profile.github} external seed={711} ariaLabel="View Madhav-Agg on GitHub">
                VIEW GITHUB <Nudge>↗</Nudge>
              </SketchButton>
            </div>
          </DoodleBorder>
          <p className="mt-3 font-hand text-xl text-accent">real activity, no fake repos</p>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <p className="label-mono mb-3 text-[0.75rem] font-bold text-accent">// TERMINAL</p>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
