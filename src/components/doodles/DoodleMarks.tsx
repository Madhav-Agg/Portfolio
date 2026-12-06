import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { pen } from "./pen";
import { sketchEllipse } from "../../lib/sketch";

/** Hand-drawn wavy underline that draws itself when scrolled into view. */
export function DoodleUnderline({
  children,
  className = "",
  stroke = "text-accent",
  delay = 0.2,
}: {
  children: ReactNode;
  className?: string;
  stroke?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <svg
        aria-hidden="true"
        focusable="false"
        className={`pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible ${stroke}`}
        viewBox="0 0 120 12"
        preserveAspectRatio="none"
      >
        <motion.path
          {...pen}
          d="M2 7 Q15 2 30 7 T60 6 T92 7 T118 4"
          vectorEffect="non-scaling-stroke"
          strokeWidth={2.4}
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}

/** Hand-drawn loop around inline content (highlight). */
export function DoodleCircle({
  children,
  className = "",
  stroke = "text-accent",
  seed = 5,
}: {
  children: ReactNode;
  className?: string;
  stroke?: string;
  seed?: number;
}) {
  const reduce = useReducedMotion();
  const d = sketchEllipse(50, 20, 48, 17, seed);
  return (
    <span className={`relative inline-block px-3 py-1 ${className}`}>
      {children}
      <svg
        aria-hidden="true"
        focusable="false"
        className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${stroke}`}
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
      >
        <motion.path
          {...pen}
          d={d}
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />
      </svg>
    </span>
  );
}

/** Hand-drawn check mark inside a loop. The ring and tick draw themselves when scrolled into view. */
export function DoodleCheck({ size = 34, className = "" }: { size?: number; className?: string }) {
  const reduce = useReducedMotion();
  const d = sketchEllipse(17, 17, 14, 14, 9);
  const draw = (delay: number, dur: number) => ({
    initial: reduce ? false : { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true },
    transition: { duration: dur, delay, ease: "easeOut" as const },
  });
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 34 34"
      className={`shrink-0 overflow-visible ${className}`}
    >
      <motion.path {...pen} d={d} {...draw(0.1, 0.6)} />
      <motion.path {...pen} d="M9 18 Q12 21 15 24 Q20 15 26 10" strokeWidth={2.4} {...draw(0.55, 0.35)} />
    </svg>
  );
}

/**
 * Curved connector with an arrow head, as used between diagram nodes.
 * Dashes can march when an ancestor `.draw-parent` is hovered.
 */
export function DoodleConnector({
  width = 80,
  height = 40,
  bend = -12,
  className = "",
  dashed = true,
  marchOnHover = true,
}: {
  width?: number;
  height?: number;
  bend?: number;
  className?: string;
  dashed?: boolean;
  marchOnHover?: boolean;
}) {
  const my = height / 2;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={`shrink-0 overflow-visible ${className}`}
    >
      <path
        {...pen}
        d={`M2 ${my} Q${width / 2} ${my + bend} ${width - 6} ${my}`}
        strokeDasharray={dashed ? "5 5" : undefined}
        className={marchOnHover ? "march-hover" : undefined}
      />
      <path {...pen} d={`M${width - 14} ${my - 6} Q${width - 9} ${my - 2} ${width - 5} ${my} Q${width - 9} ${my + 3} ${width - 14} ${my + 7}`} />
    </svg>
  );
}
