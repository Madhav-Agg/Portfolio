import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  DoodleArrow,
  DoodleBorder,
  DoodleCpu,
  DoodleDatabase,
  DoodleGit,
  DoodleStar,
  DoodleTerminal,
  DoodleUnderline,
} from "../components/doodles";
import { SketchButton } from "../components/Bits";
import { Parallax } from "../components/Parallax";
import { education, profile } from "../data/content";
import { GUTTER, WRAP } from "../lib/layout";

/**
 * Every interactive element in the sketch is declared once here, with its own id and its own note.
 * The hover target and the tooltip it shows are the same element, so a note can only ever appear
 * next to the thing the pointer (or keyboard focus) is actually on.
 */
const NOTES = {
  react: "→ rendering...",
  java: "→ compiling...",
  spring: "→ brewing...",
  api: "→ answering requests...",
  mysql: "→ storing rows...",
  git: "→ pushing...",
  terminal: "→ ./run",
  database: "→ persisting...",
  cpu: "→ computing...",
} as const;
type HotId = keyof typeof NOTES;

type HotCtx = { active: HotId | null; setActive: (id: HotId | null) => void };

function Hot({
  id,
  ctx,
  noteClass,
  className = "",
  label,
  children,
}: {
  id: HotId;
  ctx: HotCtx;
  noteClass: string;
  className?: string;
  /** Accessible name; the visible note is decorative. */
  label: string;
  children: ReactNode;
}) {
  const on = ctx.active === id;
  return (
    <span
      className={`relative inline-flex ${className}`}
      tabIndex={0}
      role="img"
      aria-label={label}
      data-hot={id}
      onPointerEnter={() => ctx.setActive(id)}
      onPointerLeave={() => ctx.setActive(null)}
      onFocus={() => ctx.setActive(id)}
      onBlur={() => ctx.setActive(null)}
    >
      {children}
      {on && (
        <span
          aria-hidden="true"
          data-note={id}
          className={`note-in pointer-events-none absolute z-10 -rotate-2 whitespace-nowrap font-hand text-xl text-accent ${noteClass}`}
        >
          {NOTES[id]}
        </span>
      )}
    </span>
  );
}

function Node({ children, seed, accent = false }: { children: ReactNode; seed: number; accent?: boolean }) {
  return (
    <DoodleBorder seed={seed} amp={1.3} className="bg-paper">
      <span className={`label-mono block whitespace-nowrap px-3 py-2 text-[0.75rem] font-bold lg:text-xs xl:px-4 xl:py-2.5 xl:text-[0.8125rem] 2xl:px-5 2xl:py-3 2xl:text-sm ${accent ? "text-accent" : ""}`}>
        {children}
      </span>
    </DoodleBorder>
  );
}

const Arrow = () => <DoodleArrow length={36} curve={-3} className="mx-1 text-accent" />;

/** Notebook sketch of the current stack. Every node is from the resume. */
function StackSketch({ ctx }: { ctx: HotCtx }) {
  return (
    <div>
      {/* sm+: horizontal row, React sits above the REST API node */}
      <div className="hidden sm:block">
        <div className="flex items-center pt-16">
          <Hot id="java" ctx={ctx} label="Java" noteClass="-top-8 left-0">
            <Node seed={202}>JAVA</Node>
          </Hot>
          <Arrow />
          <Hot id="spring" ctx={ctx} label="Spring Boot" noteClass="-top-8 left-0">
            <Node seed={203}>SPRING BOOT</Node>
          </Hot>
          <Arrow />
          <div className="relative">
            <div className="absolute bottom-full left-1/2 mb-1 flex -translate-x-1/2 flex-col items-center">
              <Hot id="react" ctx={ctx} label="React, the front end" noteClass="left-full top-1 ml-2">
                <Node seed={201}>REACT</Node>
              </Hot>
              <DoodleArrow length={26} dir="down" curve={3} className="my-1 text-accent" />
            </div>
            <Hot id="api" ctx={ctx} label="REST API" noteClass="-bottom-8 left-0">
              <Node seed={204}>REST API</Node>
            </Hot>
          </div>
          <Arrow />
          <Hot id="mysql" ctx={ctx} label="MySQL database" noteClass="-bottom-8 right-0">
            <Node seed={205} accent>
              MYSQL
            </Node>
          </Hot>
        </div>
        <p aria-hidden="true" className="mt-10 font-hand text-xl text-accent">
          frontend ↑ &nbsp; backend →
        </p>
      </div>

      {/* mobile: vertical, React beside the API */}
      <div className="flex flex-col items-start gap-0 sm:hidden" role="img" aria-label="Java, Spring Boot, REST API with React, then MySQL">
        <Node seed={202}>JAVA</Node>
        <DoodleArrow length={24} dir="down" curve={3} className="my-1 ml-6 text-accent" />
        <Node seed={203}>SPRING BOOT</Node>
        <DoodleArrow length={24} dir="down" curve={3} className="my-1 ml-6 text-accent" />
        <div className="flex items-center">
          <Node seed={204}>REST API</Node>
          <DoodleArrow length={30} dir="left" curve={-3} className="mx-1 text-accent" />
          <Node seed={201}>REACT</Node>
        </div>
        <DoodleArrow length={24} dir="down" curve={3} className="my-1 ml-6 text-accent" />
        <Node seed={205} accent>
          MYSQL
        </Node>
      </div>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<HotId | null>(null);
  const ctx: HotCtx = { active, setActive };
  const fade = (d: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay: d } };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className={`relative ${GUTTER} pb-8 pt-36 md:pt-40 lg:flex lg:min-h-[88svh] lg:items-center lg:pb-12`}
    >
      <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 xl:gap-24`}>
        <div>
          <motion.p {...fade(0)} className="label-mono mb-5 text-ink2">
            <span className="text-accent">&gt;</span> B.Tech · {education.field} · {education.from}–{education.to}
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="text-[2.4rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[3.6rem] xl:text-7xl 2xl:text-[5.25rem]"
          >
            I build <DoodleUnderline>web apps</DoodleUnderline> with Java, Spring Boot &amp; React.
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-7 max-w-2xl text-base leading-relaxed text-ink2 sm:text-lg lg:text-xl">
            {profile.heroText}
          </motion.p>

          <motion.p {...fade(0.2)} className="mt-4 font-hand text-2xl text-accent lg:text-3xl">
            still early — learning by building.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap items-center gap-4">
            <SketchButton href="#projects" seed={31} solid ariaLabel="See projects">
              SEE PROJECTS ↓
            </SketchButton>
            <SketchButton href={profile.resume} seed={32} external ariaLabel="Open resume PDF">
              RESUME
            </SketchButton>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="relative mx-auto w-full max-w-[440px] py-6 lg:max-w-[600px] 2xl:max-w-[720px]">
          <StackSketch ctx={ctx} />

          {/* Doodle row: each icon is its own hover target with its own note */}
          <div className="relative mt-12 flex items-end justify-between gap-4 text-ink">
            <Hot id="git" ctx={ctx} label="Git" noteClass="bottom-full left-0 mb-1">
              <DoodleGit size={36} />
            </Hot>
            <Hot id="terminal" ctx={ctx} label="Terminal" noteClass="bottom-full left-0 mb-1">
              <div className="relative">
                <DoodleTerminal size={92} />
                <span aria-hidden="true" className="label-mono absolute left-[43px] top-[34px] text-[0.75rem] text-accent">$ _</span>
              </div>
            </Hot>
            <Hot id="database" ctx={ctx} label="Database" noteClass="bottom-full left-1/2 mb-1 -translate-x-1/2" className="hidden sm:inline-flex">
              <DoodleDatabase size={36} />
            </Hot>
            <Hot id="cpu" ctx={ctx} label="Processor" noteClass="bottom-full right-0 mb-1" className="hidden sm:inline-flex">
              <DoodleCpu size={40} />
            </Hot>
            <Parallax depth={8}>
              <DoodleStar className="text-accent" />
            </Parallax>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
