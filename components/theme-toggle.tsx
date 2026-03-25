"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    setTheme(currentTheme);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-11 w-16 items-center justify-center rounded-full border border-white/60 bg-white/80 text-foreground shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-accent hover:text-accent dark:border-stone-700/70 dark:bg-stone-950/70"
      aria-label="Toggle theme"
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
        {mounted && theme === "dark" ? "Sun" : "Moon"}
      </span>
    </button>
  );
}
