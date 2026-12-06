import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { useFinePointer } from "../hooks/useMedia";
import { usePointerSubscription } from "../hooks/usePointer";

/**
 * Shifts its child a few pixels with the cursor. `depth` is the max travel in px.
 * Writes transforms directly (no React re-render), fine pointers only.
 */
export function Parallax({
  depth = 8,
  className = "",
  children,
}: {
  depth?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);

  usePointerSubscription((nx, ny) => {
    if (ref.current) ref.current.style.transform = `translate3d(${nx * depth}px, ${ny * depth}px, 0)`;
  }, fine && !reduce);

  return (
    <div ref={ref} className={className} style={{ transition: "transform 0.25s ease-out", willChange: "transform" }}>
      {children}
    </div>
  );
}
