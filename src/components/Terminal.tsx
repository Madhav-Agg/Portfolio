import { useRef, useState } from "react";
import { DoodleBorder } from "./doodles";
import { education, profile, projects } from "../data/content";

const ABOUT = [
  "> B.Tech student",
  "> Java + Spring Boot",
  "> React",
  "> AI / ML",
  "> currently building...",
];

function run(cmd: string): string[] | "clear" {
  switch (cmd.trim().toLowerCase().replace(/^\.\//, "")) {
    case "":
      return [];
    case "help":
      return ["commands: whoami · about · projects · stack · github · contact · clear"];
    case "whoami":
      return [profile.name.toLowerCase().replace(" ", "-")];
    case "about":
      return ABOUT;
    case "projects":
    case "ls projects":
      return projects.map((p) => `${p.slug}/`);
    case "stack":
      return ["java → spring boot → spring data jpa → mysql / h2", "react (frontend)"];
    case "github":
      return [profile.github];
    case "contact":
      return [profile.email];
    case "school":
      return [`${education.school}, ${education.degree} ${education.field}`];
    case "clear":
      return "clear";
    default:
      return [`command not found: ${cmd.trim()} (try: help)`];
  }
}

type Line = { kind: "cmd" | "out"; text: string };

/** One small, optional terminal. Not a navigation system — just a tiny easter egg. */
export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "cmd", text: "whoami" },
    { kind: "out", text: "madhav" },
    { kind: "cmd", text: "./about" },
    ...ABOUT.map((t) => ({ kind: "out" as const, text: t })),
  ]);
  const [value, setValue] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const out = run(value);
    setLines((prev) =>
      out === "clear"
        ? []
        : [...prev, { kind: "cmd", text: value }, ...out.map((t) => ({ kind: "out" as const, text: t }))],
    );
    setValue("");
    requestAnimationFrame(() => {
      const el = scroller.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  };

  return (
    <DoodleBorder seed={700} amp={2} className="bg-paper2/50">
      <div className="border-b-2 border-dashed border-ink/30 px-4 py-2">
        <p className="label-mono text-[0.75rem] text-ink2">madhav@portfolio:~$ &nbsp;<span className="text-accent">type “help”</span></p>
      </div>
      <div
        ref={scroller}
        role="log"
        aria-label="Terminal output"
        className="max-h-56 overflow-y-auto px-4 py-3 font-mono text-[0.7812rem] leading-relaxed"
      >
        {lines.map((l, i) => (
          <p key={i} className={l.kind === "cmd" ? "mt-1 font-bold" : "break-words text-ink2"}>
            {l.kind === "cmd" && <span className="text-accent">$ </span>}
            {l.text}
          </p>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 border-t-2 border-dashed border-ink/30 px-4 py-2.5">
        <label htmlFor="term-input" className="font-mono text-[0.7812rem] text-accent">
          $
        </label>
        <input
          id="term-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="help"
          aria-label="Terminal command"
          className="min-w-0 flex-1 bg-transparent py-2 font-mono text-[16px] outline-none placeholder:text-ink2/50 sm:text-[0.7812rem]"
        />
      </form>
    </DoodleBorder>
  );
}
