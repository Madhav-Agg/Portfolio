import { DoodleBorder, DoodleConnector } from "./doodles";
import { Nudge, SketchButton } from "./Bits";
import type { Project } from "../data/content";

/** Architecture strip built only from the stack named in the resume. */
export function FlowStrip({ flow, seed }: { flow: string[]; seed: number }) {
  return (
    <div
      role="img"
      aria-label={`Stack: ${flow.join(" to ")}`}
      className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-0"
    >
      {flow.map((n, i) => (
        <div key={n} className="flex flex-col items-start sm:flex-row sm:items-center">
          <DoodleBorder seed={seed + i} amp={1.2} className="bg-paper">
            <span className="label-mono block whitespace-nowrap px-3 py-2 text-[0.75rem] font-bold">{n.toUpperCase()}</span>
          </DoodleBorder>
          {i < flow.length - 1 && (
            <>
              <DoodleConnector width={44} height={26} className="hidden text-accent sm:block" />
              <DoodleConnector width={30} height={26} className="my-0.5 ml-5 rotate-90 text-accent sm:hidden" />
            </>
          )}
        </div>
      ))}
    </div>
  );
}

/** Both links come straight from the resume; the demo button only renders when a demo URL exists. */
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SketchButton href={project.repo} external seed={601} ariaLabel={`${project.name} on GitHub`}>
        GITHUB <Nudge>↗</Nudge>
      </SketchButton>
      {project.demo && (
        <SketchButton href={project.demo} external seed={602} solid ariaLabel={`${project.name} live demo`}>
          LIVE DEMO <Nudge>↗</Nudge>
        </SketchButton>
      )}
    </div>
  );
}
