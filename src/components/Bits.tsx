import type { ReactNode } from "react";
import { DoodleArrow, DoodleBorder } from "./doodles";

/** Hand-drawn button / link. Renders an <a> or <button>. */
export function SketchButton({
  href,
  onClick,
  children,
  seed = 1,
  solid = false,
  external = false,
  ariaLabel,
  className = "",
}: {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  seed?: number;
  solid?: boolean;
  external?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const inner = (
    <DoodleBorder seed={seed} redraw className={`draw-parent ${solid ? "bg-ink text-paper" : "bg-paper"}`}>
      <span className="label-mono flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-[0.75rem] font-bold lg:min-h-0">{children}</span>
    </DoodleBorder>
  );
  const cls = `press inline-block ${className}`;
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}

/** Inline text link with a small sliding underline. */
export function InkLink({
  href,
  children,
  external = true,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`ink-link ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** A vertical hand-drawn flow of labelled steps, used to fill empty space. */
export function VerticalFlow({ steps, caption }: { steps: string[]; caption?: string }) {
  return (
    <div aria-hidden="true" className="inline-flex flex-col items-center text-ink">
      {steps.map((s, i) => (
        <div key={s} className="flex flex-col items-center">
          <DoodleBorder seed={300 + i * 5} amp={1.2}>
            <span
              className={`label-mono block px-3 py-1.5 text-[0.75rem] font-bold ${
                i === steps.length - 1 ? "text-accent" : ""
              }`}
            >
              {s}
            </span>
          </DoodleBorder>
          {i < steps.length - 1 && (
            <svg width="14" height="26" viewBox="0 0 14 26" className="overflow-visible text-accent">
              <path
                d="M7 2 Q5.5 12 7 22 M2 17 Q5 20 7 23 Q10 20 12 17"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      ))}
      {caption && <p className="mt-2 font-hand text-xl text-accent">{caption}</p>}
    </div>
  );
}

/** Arrow glyph that slides a little when the parent `.draw-parent` is hovered. */
export function Nudge({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="nudge inline-block">
      {children}
    </span>
  );
}

/** Four small ink corner ticks that appear when the parent `.draw-parent` is hovered. */
export function Corners() {
  return (
    <span aria-hidden="true" className="corners pointer-events-none absolute inset-0">
      <i className="c tl" />
      <i className="c tr" />
      <i className="c bl" />
      <i className="c br" />
    </span>
  );
}

/** A compact left-to-right flow of labelled steps; wraps on narrow screens. */
export function HorizontalFlow({ steps, caption, seed = 300 }: { steps: string[]; caption?: string; seed?: number }) {
  return (
    <div role="img" aria-label={`${caption ? caption + ": " : ""}${steps.join(" → ")}`}>
      <ol aria-hidden="true" className="flex flex-wrap items-center gap-y-3">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center">
            <DoodleBorder seed={seed + i * 5} amp={1.2} className="bg-paper">
              <span
                className={`label-mono block px-3 py-1.5 text-[0.75rem] font-bold ${
                  i === steps.length - 1 ? "text-accent" : ""
                }`}
              >
                {s}
              </span>
            </DoodleBorder>
            {i < steps.length - 1 && <DoodleArrow length={28} curve={-3} className="mx-0.5 text-accent" />}
          </li>
        ))}
      </ol>
    </div>
  );
}
