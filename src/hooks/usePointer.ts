import { useEffect, useRef } from "react";

/**
 * Tracks the pointer without causing React re-renders.
 * Returns a ref holding normalized coords (-1..1 relative to viewport centre)
 * and a subscribe function that fires in rAF.
 */
type Listener = (x: number, y: number, px: number, py: number) => void;

const listeners = new Set<Listener>();
let started = false;
let raf = 0;
let px = 0;
let py = 0;

function loop() {
  raf = 0;
  const nx = (px / window.innerWidth) * 2 - 1;
  const ny = (py / window.innerHeight) * 2 - 1;
  listeners.forEach((l) => l(nx, ny, px, py));
}

function start() {
  if (started) return;
  started = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    },
    { passive: true },
  );
}

/** Subscribe to pointer movement (rAF-throttled, no re-renders). */
export function usePointerSubscription(cb: Listener, enabled = true) {
  const ref = useRef(cb);
  ref.current = cb;
  useEffect(() => {
    if (!enabled) return;
    start();
    const l: Listener = (...a) => ref.current(...a);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, [enabled]);
}
