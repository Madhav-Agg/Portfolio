import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

/** Light/dark switch. Shows the icon of the theme you would switch to. */
export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="press theme-toggle flex h-11 w-11 lg:h-10 lg:w-10 items-center justify-center rounded text-ink hover:text-accent"
    >
      {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}
