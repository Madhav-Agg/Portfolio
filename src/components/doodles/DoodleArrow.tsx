import { motion, useReducedMotion } from "framer-motion";
import { pen } from "./pen";

/** Plain hand-drawn arrow. `dir` rotates it; `animated` marches dashes along the shaft. */
export function DoodleArrow({
  length = 64,
  dir = "right",
  className = "",
  curve = 0,
  dashed = false,
  marchOnHover = false,
}: {
  length?: number;
  dir?: "right" | "left" | "down" | "up";
  className?: string;
  /** Bend of the shaft in px (positive bows downward). */
  curve?: number;
  dashed?: boolean;
  /** Dashes march when a parent `.draw-parent` is hovered. */
  marchOnHover?: boolean;
}) {
  const h = 24;
  const mid = h / 2;
  const rot = { right: 0, down: 90, left: 180, up: 270 }[dir];
  const shaft = `M3 ${mid} Q${length / 2} ${mid + curve} ${length - 4} ${mid - curve / 8}`;
  const head = `M${length - 12} ${mid - 6} Q${length - 7} ${mid - 3} ${length - 3} ${mid - curve / 8} Q${length - 7} ${mid + 3} ${length - 12} ${mid + 7}`;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={length}
      height={h}
      viewBox={`0 0 ${length} ${h}`}
      className={`shrink-0 overflow-visible ${className}`}
      style={{ transform: `rotate(${rot}deg)` }}
    >
      <path
        {...pen}
        d={shaft}
        strokeDasharray={dashed ? "5 5" : undefined}
        className={marchOnHover ? "march-hover" : undefined}
      />
      <path {...pen} d={head} />
    </svg>
  );
}

/**
 * Navbar back arrow: starts as a curled loop of ink and stretches straight on hover.
 * Both shafts share the same command structure so Framer Motion can interpolate `d`.
 */
const CURLED = "M46 15 C40 15 36 3 29 5 C22 7 24 21 32 18 C38 16 18 13 5 15";
const STRAIGHT = "M46 15 C38 15 30 15 25 15 C19 15 12 15 9 15 C7 15 6 15 5 15";

export function CurledArrow({ active, className = "" }: { active: boolean; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="52"
      height="30"
      viewBox="0 0 52 30"
      className={`overflow-visible ${className}`}
    >
      <motion.path
        {...pen}
        initial={false}
        animate={{ d: active ? STRAIGHT : CURLED }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 17 }}
      />
      <motion.path
        {...pen}
        d="M12 8 Q8 11.5 5 15 Q8 18.5 12 22"
        initial={false}
        animate={{ x: active ? -1 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.2 }}
      />
    </svg>
  );
}
