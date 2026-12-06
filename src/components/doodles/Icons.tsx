import { sketchEllipse, sketchRect } from "../../lib/sketch";
import { pen } from "./pen";

interface IconProps {
  size?: number;
  className?: string;
}

const base = (size: number, w: number, h: number, className: string) => ({
  "aria-hidden": true as const,
  focusable: "false" as const,
  width: size,
  height: (size * h) / w,
  viewBox: `0 0 ${w} ${h}`,
  className: `shrink-0 overflow-visible ${className}`,
});

const TERM = sketchRect(64, 46, 11, 1.2, 2);
export function DoodleTerminal({ size = 64, className = "" }: IconProps) {
  return (
    <svg {...base(size, 64, 46, className)}>
      <path {...pen} d={TERM} />
      <path {...pen} d="M3 12 Q32 11 61 12" />
      <circle cx="9" cy="7" r="1.2" fill="currentColor" />
      <circle cx="15" cy="7" r="1.2" fill="currentColor" />
      <circle cx="21" cy="7" r="1.2" fill="currentColor" />
      <path {...pen} d="M10 20 L17 26 L10 32" />
      <path {...pen} d="M22 33 L34 33" />
    </svg>
  );
}

const DB_TOP = sketchEllipse(24, 10, 17, 6, 4);
export function DoodleDatabase({ size = 48, className = "" }: IconProps) {
  return (
    <svg {...base(size, 48, 56, className)}>
      <path {...pen} d={DB_TOP} />
      <path {...pen} d="M7 10 Q6.5 26 7 44 Q24 56 41 44 Q41.5 26 41 10" />
      <path {...pen} d="M7 22 Q24 33 41 22" />
      <path {...pen} d="M7 33 Q24 44 41 33" />
    </svg>
  );
}

const CPU = sketchRect(48, 48, 7, 1.1, 8);
export function DoodleCpu({ size = 52, className = "" }: IconProps) {
  return (
    <svg {...base(size, 48, 48, className)}>
      <path {...pen} d={CPU} />
      <path {...pen} d="M18 18 L30 18 L30 30 L18 30 Z" />
      {[16, 24, 32].map((p) => (
        <g key={p}>
          <path {...pen} d={`M${p} 8 L${p} 2`} />
          <path {...pen} d={`M${p} 40 L${p} 46`} />
          <path {...pen} d={`M8 ${p} L2 ${p}`} />
          <path {...pen} d={`M40 ${p} L46 ${p}`} />
        </g>
      ))}
    </svg>
  );
}

export function DoodleGit({ size = 48, className = "" }: IconProps) {
  return (
    <svg {...base(size, 48, 56, className)}>
      <path {...pen} d="M12 14 Q12.5 28 12 42" />
      <path {...pen} d="M12 24 Q12 18 24 18 Q36 18 36 24" />
      <circle {...pen} cx="12" cy="10" r="5" fill="none" stroke="currentColor" />
      <circle {...pen} cx="12" cy="47" r="5" fill="none" stroke="currentColor" />
      <circle {...pen} cx="36" cy="30" r="5" fill="none" stroke="currentColor" />
      <path {...pen} d="M36 25 Q36.5 22 36 20" />
    </svg>
  );
}

export function DoodleStar({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, 24, 24, className)}>
      <path {...pen} d="M12 2 Q12.5 12 12 22" />
      <path {...pen} d="M3 6 Q12 12 21 18" />
      <path {...pen} d="M21 6 Q12 12 3 18" />
    </svg>
  );
}

/** `kind` = "curly" ({ }) or "angle" (< />). */
export function DoodleBracket({
  size = 40,
  kind = "curly",
  className = "",
}: IconProps & { kind?: "curly" | "angle" }) {
  return (
    <svg {...base(size, 56, 40, className)}>
      {kind === "curly" ? (
        <>
          <path {...pen} d="M16 4 Q8 4 8 12 Q8 18 3 20 Q8 22 8 28 Q8 36 16 36" />
          <path {...pen} d="M40 4 Q48 4 48 12 Q48 18 53 20 Q48 22 48 28 Q48 36 40 36" />
        </>
      ) : (
        <>
          <path {...pen} d="M16 8 L4 20 L16 32" />
          <path {...pen} d="M24 34 L32 6" />
          <path {...pen} d="M40 8 L52 20 L40 32" />
        </>
      )}
    </svg>
  );
}
