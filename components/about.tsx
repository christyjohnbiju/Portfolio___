import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { portfolio } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <FadeIn className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            eyebrow="About"
            title="Built on curiosity, leadership, and practical execution."
            description="A focused profile that brings together technical depth, product intuition, and a strong bias toward building useful things well."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <article className="rounded-3xl border border-border/70 bg-card p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Professional Summary
              </p>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                {portfolio.summary}
              </p>
            </article>
            <article className="rounded-3xl border border-border/70 bg-card p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Education
              </p>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                {portfolio.education}
              </p>
            </article>
            <article className="rounded-3xl border border-border/70 bg-card p-6 sm:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Leadership
              </p>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                {portfolio.leadership}
              </p>
            </article>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
