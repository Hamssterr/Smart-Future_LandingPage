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
    return <div className="h-8 w-[58px] rounded-full bg-muted animate-pulse" />;
  }

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className={`
        group relative inline-flex h-8 w-[58px] shrink-0 items-center rounded-full border
        transition-all duration-300 ease-in-out
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
        focus-visible:ring-offset-background
        ${
          isDark
            ? "border-primary/30 bg-primary/20 shadow-[inset_0_0_12px_rgba(255,255,255,0.08)]"
            : "border-border bg-muted shadow-sm"
        }
      `}>
      <span className="sr-only">Toggle theme</span>

      <span
        className={`
          absolute left-2 text-muted-foreground transition-all duration-300
          ${isDark ? "opacity-0 scale-75" : "opacity-100 scale-100"}
        `}>
        <Sun className="h-3.5 w-3.5" />
      </span>

      <span
        className={`
          absolute right-2 text-primary transition-all duration-300
          ${isDark ? "opacity-100 scale-100" : "opacity-0 scale-75"}
        `}>
        <Moon className="h-3.5 w-3.5" />
      </span>

      <span
        className={`
          relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-background
          shadow-md ring-1 ring-border transition-transform duration-300 ease-in-out
          ${isDark ? "translate-x-[28px]" : "translate-x-1"}
        `}>
        {isDark ? (
          <Moon className="h-3.5 w-3.5 text-primary" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-amber-500" />
        )}
      </span>
    </button>
  );
}
