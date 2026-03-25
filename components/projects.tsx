"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/motion";
import { projects } from "@/data/portfolio";

export function Projects() {
  return (
    <section id="projects" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <FadeIn>
          <SectionHeading
            eyebrow="Projects"
            title="Selected work across AI, IoT, and full stack product experiences."
            description="A compact showcase of systems built to solve practical problems, communicate clearly, and scale beyond a prototype mindset."
          />
        </FadeIn>
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.title} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -10, scale: 1.015 }}
                transition={{ duration: 0.28 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur transition hover:shadow-2xl hover:shadow-emerald-500/10 dark:border-stone-800 dark:bg-stone-900/70 dark:hover:shadow-black/30"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-accent to-orange-400 opacity-80" />
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                    Project
                  </p>
                  <span className="rounded-full border border-border bg-white/70 px-3 py-1 text-xs text-slate-500 dark:bg-slate-950/70">
                    Featured
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-foreground">{project.title}</h3>
                <p className="mt-4 flex-1 text-base leading-7 text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-4">
                  <Link
                    href={project.github}
                    className="text-sm font-semibold text-foreground transition group-hover:text-accent"
                    target="_blank"
                  >
                    GitHub
                  </Link>
                  {project.demo === "#" ? (
                    <span className="text-sm font-semibold text-slate-400">Demo on request</span>
                  ) : (
                    <Link
                      href={project.demo}
                      className="text-sm font-semibold text-foreground transition group-hover:text-accent"
                      target="_blank"
                    >
                      Live Demo
                    </Link>
                  )}
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
