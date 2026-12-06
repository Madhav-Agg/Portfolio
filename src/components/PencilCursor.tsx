import { useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useFinePointer } from "../hooks/useMedia";
import { usePointerSubscription } from "../hooks/usePointer";

/** A very small ink dot that trails the pointer. Fine pointers only; never replaces the real cursor. */
export function PencilCursor() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);
  const enabled = fine && !reduce;

  usePointerSubscription((_a, _b, x, y) => {
    if (ref.current) {
      ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ref.current.style.opacity = "0.75";
    }
  }, enabled);

  if (!enabled) return null;
  return <div ref={ref} aria-hidden="true" className="pencil-dot" style={{ opacity: 0 }} />;
}
