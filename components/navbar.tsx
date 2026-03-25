"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-white/60 backdrop-blur-xl dark:border-stone-800 dark:bg-stone-950/65">
      <nav className="mx-auto max-w-6xl px-5 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="#home" className="flex min-w-0 items-center gap-3 text-sm font-semibold tracking-[0.18em] text-foreground sm:tracking-[0.24em]">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-orange-400 text-white shadow-lg shadow-emerald-500/20">
              C
            </span>
            <span className="truncate">CJB</span>
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-600 transition hover:-translate-y-0.5 hover:text-accent dark:text-slate-300"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
        </div>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm text-slate-600 shadow-sm backdrop-blur transition hover:border-accent hover:text-accent dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-300"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
