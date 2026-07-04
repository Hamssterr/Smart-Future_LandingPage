"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-6 w-[42px] animate-pulse rounded-full bg-muted" />;
  }

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className={`
        relative inline-flex h-6 w-[42px] shrink-0 items-center rounded-full border
        transition-all duration-300 ease-out
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-ring
        focus-visible:ring-offset-2
        focus-visible:ring-offset-background
        ${
          isDark
            ? "border-primary/30 bg-primary/20"
            : "border-border bg-muted shadow-sm"
        }
      `}>
      {/* Background icons */}
      <Sun
        className={`
          absolute left-1.5 h-2.5 w-2.5 text-amber-500
          transition-all duration-300
          ${isDark ? "scale-75 opacity-0" : "scale-100 opacity-100"}
        `}
      />

      <Moon
        className={`
          absolute right-1.5 h-2.5 w-2.5 text-primary
          transition-all duration-300
          ${isDark ? "scale-100 opacity-100" : "scale-75 opacity-0"}
        `}
      />

      {/* Toggle knob */}
      <span
        className={`
          relative z-10 flex h-5 w-5 items-center justify-center rounded-full
          bg-background shadow-sm ring-1 ring-border
          transition-transform duration-300 ease-out
          ${isDark ? "translate-x-[18px]" : "translate-x-0.5"}
        `}>
        {isDark ? (
          <Moon className="h-2.5 w-2.5 text-primary" />
        ) : (
          <Sun className="h-2.5 w-2.5 text-amber-500" />
        )}
      </span>
    </button>
  );
}
