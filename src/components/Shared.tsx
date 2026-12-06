import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DoodleUnderline } from "./doodles";

/** Fade/slide-in on scroll, skipped for reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 14,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Handwritten margin note that "writes itself" (left-to-right wipe) when scrolled into view. */
export function Annot({
  children,
  className = "",
  delay = 0.15,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const cls = `font-hand text-2xl text-accent ${className}`;
  if (reduce) return <p className={cls}>{children}</p>;
  return (
    <motion.p
      className={cls}
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.p>
  );
}

/** Notebook-style section header: `01 / ABOUT` + heading with a drawn underline. */
export function SectionHeader({
  num,
  label,
  title,
  note,
}: {
  num: string;
  label: string;
  title: string;
  note?: string;
}) {
  return (
    <Reveal className="mb-6 md:mb-8">
      <p className="label-mono mb-3 text-ink2">
        <span className="text-accent">{num}</span> / {label}
      </p>
      <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
        <DoodleUnderline>{title}</DoodleUnderline>
      </h2>
      {note && <p className="mt-3 font-hand text-2xl text-accent">{note}</p>}
    </Reveal>
  );
}

/** Small mono tag used for technologies. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="label-mono inline-block border-b-2 border-dashed border-ink/40 px-0.5 py-0.5 text-[0.75rem] text-ink">
      {children}
    </span>
  );
}
