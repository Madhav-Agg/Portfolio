import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useFinePointer } from "../../hooks/useMedia";
import { usePointerSubscription } from "../../hooks/usePointer";
import { pen } from "./pen";

const EYE = "M3 14 Q16 1 29 14 Q16 27 3 14 Z";
const MAX = 4.2; // max pupil travel in SVG units (keeps it inside the lid)

/**
 * A pair of hand-drawn eyes. Pupils follow the cursor (fine pointers only),
 * stay clamped inside the eye, and blink every few seconds.
 * Pupil motion writes straight to the DOM — no React re-renders on mouse move.
 */
export function DoodleEye({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const svgRef = useRef<SVGSVGElement>(null);
  const pupilL = useRef<SVGGElement>(null);
  const pupilR = useRef<SVGGElement>(null);
  const [blink, setBlink] = useState(false);

  usePointerSubscription((_nx, _ny, mx, my) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scale = rect.width / 72;
    [
      [pupilL.current, 16],
      [pupilR.current, 56],
    ].forEach(([g, cx]) => {
      if (!g) return;
      const ex = rect.left + (cx as number) * scale;
      const ey = rect.top + 14 * scale;
      const dx = mx - ex;
      const dy = my - ey;
      const dist = Math.hypot(dx, dy) || 1;
      const k = Math.min(dist / (90 * scale), 1) * MAX;
      (g as SVGGElement).style.transform = `translate(${(dx / dist) * k}px, ${(dy / dist) * k * 0.7}px)`;
    });
  }, fine && !reduce);

  // Occasional blink
  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout>;
    const schedule = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 140);
        schedule();
      }, 2800 + Math.random() * 3400);
    };
    schedule();
    return () => clearTimeout(t);
  }, [reduce]);

  const lid = {
    transformOrigin: "50% 50%",
    transformBox: "fill-box" as const,
    transform: blink ? "scaleY(0.08)" : "scaleY(1)",
    transition: "transform 0.09s ease-in-out",
  };

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      width="72"
      height="28"
      viewBox="0 0 72 28"
      className={`overflow-visible ${className}`}
    >
      {[0, 40].map((ox, i) => (
        <g key={ox} transform={`translate(${ox} 0)`} style={lid}>
          <clipPath id={`eye-clip-${i}`}>
            <path d={EYE} />
          </clipPath>
          <g clipPath={`url(#eye-clip-${i})`}>
            <g ref={i === 0 ? pupilL : pupilR} style={{ transition: "transform 0.08s linear" }}>
              <circle cx="16" cy="14" r="5" fill="currentColor" />
              <circle cx="14.4" cy="12.4" r="1.4" fill="rgb(var(--paper))" />
            </g>
          </g>
          <path {...pen} d={EYE} />
        </g>
      ))}
    </svg>
  );
}
