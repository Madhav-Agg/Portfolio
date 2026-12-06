import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CurledArrow, DoodleBorder, DoodleEye } from "./doodles";
import { ThemeToggle } from "./ThemeToggle";
import { useActiveSection } from "../hooks/useActiveSection";
import { navLinks, profile } from "../data/content";

const ids = navLinks.map((l) => l.id);

export function Navbar() {
  const reduce = useReducedMotion();
  const [arrowActive, setArrowActive] = useState(false);
  const active = useActiveSection(ids);
  const bar = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLUListElement>(null);

  // Mobile: the tab row scrolls sideways, so keep the active tab in view.
  useEffect(() => {
    const el = tabs.current?.querySelector<HTMLElement>('[aria-current="true"]');
    const row = tabs.current;
    if (!el || !row || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  // Scroll progress: writes a transform directly, no React re-renders.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", window.location.pathname);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-3 lg:px-8 xl:px-10 2xl:px-14">
      <nav aria-label="Main" className="mx-auto w-full max-w-[1840px]">
        <DoodleBorder seed={21} amp={1.8} className="bg-paper">
          <div
            ref={bar}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 bottom-[3px] h-[3px] origin-left bg-accent"
            style={{ transform: "scaleX(0)" }}
          />
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-2 sm:px-5">
            {/* Back arrow: curled -> straight on hover/focus */}
            <button
              type="button"
              onClick={toTop}
              onMouseEnter={() => setArrowActive(true)}
              onMouseLeave={() => setArrowActive(false)}
              onFocus={() => setArrowActive(true)}
              onBlur={() => setArrowActive(false)}
              aria-label="Back to top"
              className="press -ml-1 flex h-11 items-center lg:h-10 rounded px-1 text-ink"
            >
              <CurledArrow active={arrowActive} />
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                toTop();
              }}
              className="-my-3 truncate py-3 text-center text-sm font-extrabold tracking-tight sm:text-lg"
            >
              {profile.name}
            </a>

            <div className="-mr-1 flex items-center gap-1 sm:gap-3">
              {/* About button with eyes */}
              <a
                href="#about"
                onClick={go("about")}
                aria-label="About me"
                className="press flex h-11 items-center gap-2 rounded px-1 text-ink lg:h-10 max-[359px]:hidden"
              >
                <DoodleEye className="h-auto w-[40px] sm:w-[60px]" />
                <span className="label-mono hidden text-[0.75rem] font-bold sm:inline">About</span>
              </a>
              <ThemeToggle />
              {/* Persistent resume link */}
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open resume PDF"
                className="press label-mono flex h-10 items-center lg:h-8 border-2 border-accent px-2 text-[0.75rem] font-bold text-accent hover:bg-accent hover:text-paper sm:text-[0.75rem]"
              >
                RESUME
              </a>
            </div>
          </div>

          {/* Section index, like notebook tabs */}
          <ul
            ref={tabs}
            className="flex gap-1 overflow-x-auto border-t-2 border-dashed border-ink/25 px-2 py-1 sm:justify-center sm:gap-3"
            style={{ scrollbarWidth: "none" }}
          >
            {navLinks.map((l, i) => {
              const on = active === l.id;
              return (
                <li key={l.id} className="shrink-0">
                  <a
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    aria-current={on ? "true" : undefined}
                    className={`nav-tab label-mono relative block px-2.5 py-3 text-[0.75rem] transition-colors duration-150 sm:px-2.5 sm:py-3 sm:text-[0.75rem] lg:px-2 lg:py-2 lg:text-[0.75rem] ${
                      on ? "text-paper" : "text-ink2 hover:text-accent"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="absolute inset-0 bg-ink"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative">
                      {String(i + 1).padStart(2, "0")} {l.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </DoodleBorder>
      </nav>
    </header>
  );
}
