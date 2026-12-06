import { DoodleBracket } from "./doodles";
import { InkLink } from "./Bits";
import { GUTTER, WRAP } from "../lib/layout";
import { profile } from "../data/content";

export function Footer() {
  return (
    <footer className={`${GUTTER} pb-10 pt-6`}>
      <div className={`${WRAP} border-t-2 border-dashed border-ink/30 pt-6`}>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex items-center gap-3">
            <DoodleBracket size={30} kind="angle" />
            <p className="label-mono text-[0.75rem] text-ink2">
              © {new Date().getFullYear()} {profile.name.toUpperCase()}
            </p>
          </div>
          <nav aria-label="Footer" className="label-mono flex gap-x-5 text-[0.75rem]">
            <InkLink href={profile.linkedin} className="inline-block py-3 !pb-3">LINKEDIN</InkLink>
            <InkLink href={profile.github} className="inline-block py-3 !pb-3">GITHUB</InkLink>
            <InkLink href={`mailto:${profile.email}`} external={false} className="inline-block py-3 !pb-3">
              EMAIL
            </InkLink>
          </nav>
          <p aria-hidden="true" className="font-hand text-xl text-accent">
            EOF
          </p>
        </div>
      </div>
    </footer>
  );
}
