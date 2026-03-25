"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 pb-20 pt-14 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28"
    >
      <motion.div
        className="absolute -left-16 top-10 -z-10 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-400/20"
        animate={{ y: [0, 18, 0], x: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 top-0 -z-10 h-72 w-72 rounded-full bg-orange-300/20 blur-3xl dark:bg-orange-400/20"
        animate={{ y: [0, -18, 0], x: [0, -14, 0] }}
        transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <div className="mx-auto grid max-w-6xl gap-10 sm:gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55 }}
            className="inline-flex max-w-full items-center rounded-full border border-accent/20 bg-white/80 px-4 py-2 text-center text-sm text-accent shadow-sm backdrop-blur dark:bg-slate-900/80"
          >
            Open to impactful AI and full stack opportunities
          </motion.div>
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
              {portfolio.title}
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {portfolio.name}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
              {portfolio.tagline}
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#projects"
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 via-accent to-orange-400 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:shadow-glow sm:w-auto"
            >
              View Projects
            </Link>
            <Link
              href={portfolio.resumePath}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/70 bg-white/80 px-6 py-3 text-sm font-semibold text-foreground shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-accent hover:text-accent dark:border-slate-700 dark:bg-slate-950/80 sm:w-auto"
              target="_blank"
            >
              Download Resume
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {["Responsive Web Apps", "Applied AI", "Community Leadership"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-border/70 bg-white/70 px-4 py-2 text-sm text-slate-600 shadow-sm backdrop-blur dark:bg-slate-900/70 dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-r from-emerald-400/20 via-orange-300/10 to-transparent blur-2xl" />
          <div className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/30">
            <div className="rounded-[1.5rem] border border-white/60 bg-gradient-to-br from-white via-orange-50 to-emerald-50 p-6 dark:border-stone-800 dark:from-stone-950 dark:via-stone-900 dark:to-stone-900">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Focus Areas</span>
                  <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-600">
                    Available
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {["AI Products", "Full Stack Apps", "Computer Vision", "IoT Integrations"].map(
                    (item) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <p className="text-sm font-medium text-foreground">{item}</p>
                      </div>
                    ),
                  )}
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-stone-950 via-stone-900 to-emerald-700 p-5 text-stone-50 dark:from-emerald-700 dark:via-emerald-600 dark:to-orange-400">
                  <p className="text-sm uppercase tracking-[0.26em] text-stone-300 dark:text-orange-50">
                    Approach
                  </p>
                  <p className="mt-3 text-base leading-7">
                    I blend design clarity, production-ready engineering, and AI-driven problem
                    solving to deliver software that feels sharp and works hard.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
