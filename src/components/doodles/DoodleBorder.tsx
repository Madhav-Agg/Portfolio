import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { sketchRect } from "../../lib/sketch";
import { pen } from "./pen";

interface Props {
  children?: ReactNode;
  className?: string;
  /** Seed so each border wobbles differently but stably. */
  seed?: number;
  amp?: number;
  /** When inside a `.draw-parent`, the stroke redraws itself on hover/focus. */
  redraw?: boolean;
  /** Tailwind text color class for the stroke, e.g. "text-accent". */
  stroke?: string;
  strokeWidth?: number;
  /** Optional dashed construction look. */
  dashed?: boolean;
}

/** Wraps content in a hand-drawn SVG border instead of a CSS border. */
export function DoodleBorder({
  children,
  className = "",
  seed = 3,
  amp = 1.6,
  redraw = false,
  stroke = "text-ink",
  strokeWidth = 1.8,
  dashed = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSize({ w: Math.round(el.offsetWidth), h: Math.round(el.offsetHeight) });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const d = useMemo(
    () => (size.w > 0 ? sketchRect(size.w, size.h, seed, amp) : ""),
    [size.w, size.h, seed, amp],
  );

  return (
    <div ref={ref} className={`relative ${className}`}>
      {d && (
        <svg
          aria-hidden="true"
          focusable="false"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          className={`draw-hover pointer-events-none absolute inset-0 overflow-visible ${stroke}`}
        >
          <path
            {...pen}
            d={d}
            strokeWidth={strokeWidth}
            strokeDasharray={dashed ? "6 6" : undefined}
            pathLength={redraw ? 1 : undefined}
            className={redraw ? "stroke-redraw" : undefined}
          />
        </svg>
      )}
      {children}
    </div>
  );
}
