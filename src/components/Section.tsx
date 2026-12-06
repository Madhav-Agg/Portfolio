import type { ReactNode } from "react";
import { GUTTER, WRAP } from "../lib/layout";

/** Standard page wrapper for numbered sections. */
export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-28 ${GUTTER} py-10 sm:py-12 md:py-14 ${className}`}>
      <div className={WRAP}>{children}</div>
    </section>
  );
}
