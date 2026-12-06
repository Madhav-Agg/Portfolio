import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { DoodleBorder } from "./doodles";
import { ProjectLinks, FlowStrip } from "./ProjectParts";
import { SketchButton } from "./Bits";
import { Tag } from "./Shared";
import type { Project } from "../data/content";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-dashed border-ink/25 py-5">
      <h4 className="label-mono mb-2 text-[0.75rem] font-bold text-accent">{title}</h4>
      {children}
    </section>
  );
}

export function CaseStudy({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    if (!project) return;
    opener.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        // keep focus inside the dialog
        const root = document.getElementById("case-study-dialog");
        const f = root?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!f || !f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/40 px-3 py-6 sm:py-12"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            id="case-study-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            className="w-full max-w-2xl"
            initial={reduce ? false : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: 10, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <DoodleBorder seed={77} amp={2} className="bg-paper p-5 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="label-mono text-[0.75rem] font-bold text-accent">{project.id} · CASE STUDY</p>
                  <h3 id="case-title" className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {project.name}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="press -mr-2 -mt-2 rounded p-2 text-ink hover:text-accent"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5">
                <Block title="OVERVIEW">
                  <p className="leading-relaxed">{project.blurb}</p>
                </Block>
                {project.study.problem && (
                  <Block title="PROBLEM">
                    <p className="leading-relaxed">{project.study.problem}</p>
                  </Block>
                )}
                <Block title="WHAT I BUILT">
                  <ul className="space-y-1.5 text-[0.9688rem]">
                    {project.built.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span aria-hidden="true" className="text-accent">
                          →
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </Block>
                <Block title="HOW IT WORKS">
                  <div className="mb-3 overflow-x-auto pb-1">
                    <FlowStrip flow={project.flow} seed={500} />
                  </div>
                  <p className="leading-relaxed">{project.study.how}</p>
                </Block>
                <Block title="TECH STACK">
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    {project.tech.map((t) => (
                      <li key={t}>
                        <Tag>{t}</Tag>
                      </li>
                    ))}
                  </ul>
                </Block>
                {project.study.challenges && (
                  <Block title="CHALLENGES">
                    <p className="leading-relaxed">{project.study.challenges}</p>
                  </Block>
                )}
                {project.study.learned && (
                  <Block title="WHAT I LEARNED">
                    <p className="leading-relaxed">{project.study.learned}</p>
                  </Block>
                )}
                <Block title="LINKS">
                  <ProjectLinks project={project} />
                </Block>
              </div>

              <div className="mt-4">
                <SketchButton onClick={onClose} seed={78}>
                  ← BACK TO PROJECTS
                </SketchButton>
              </div>
            </DoodleBorder>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
