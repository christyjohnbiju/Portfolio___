import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { experiences } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <FadeIn>
          <SectionHeading
            eyebrow="Experience"
            title="Leadership moments that strengthened both execution and communication."
            description="A timeline of roles that reflect community involvement, technical initiative, and high-energy problem solving."
          />
        </FadeIn>
        <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border md:before:left-1/2">
          {experiences.map((experience, index) => (
            <FadeIn key={experience.title} delay={index * 0.08}>
              <article className="relative grid gap-4 pl-10 md:grid-cols-2 md:gap-10 md:pl-0">
                <div className="md:text-right">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                    {experience.period}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-foreground">
                    {experience.title}
                  </h3>
                  <p className="mt-2 text-base text-slate-500 dark:text-slate-400">
                    {experience.organization}
                  </p>
                </div>
                <div className="relative rounded-3xl border border-border/70 bg-card p-6">
                  <span className="absolute -left-[2.15rem] top-8 h-4 w-4 rounded-full border-4 border-[hsl(var(--background))] bg-accent md:hidden" />
                  <span className="absolute -left-[2.15rem] top-8 hidden h-4 w-4 rounded-full border-4 border-white bg-accent dark:border-slate-950 md:block" />
                  <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
                    {experience.description}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
