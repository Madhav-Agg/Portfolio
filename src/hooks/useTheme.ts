import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";
const KEY = "theme";

function read(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function apply(t: Theme, animate: boolean) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-fade");
    window.setTimeout(() => root.classList.remove("theme-fade"), 300);
  }
  root.classList.toggle("dark", t === "dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#141419" : "#f6f1e4");
}

/**
 * Theme state. The initial class is set by the inline script in index.html (saved choice, else system),
 * so this hook only reads it. Until the user picks explicitly, the page follows system changes.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch {
        /* storage unavailable */
      }
      if (saved) return;
      const t: Theme = mq.matches ? "dark" : "light";
      apply(t, true);
      setTheme(t);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = read() === "dark" ? "light" : "dark";
    apply(next, true);
    setTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage unavailable: still switches for this visit */
    }
  }, []);

  return { theme, toggle };
}
