import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <FadeIn>
          <SectionHeading
            eyebrow="Skills"
            title="A toolkit shaped by modern web engineering and applied AI."
            description="Organized for clarity, with a mix of product-facing, backend, and intelligent systems capabilities."
          />
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {skillGroups.map((group, index) => (
            <FadeIn key={group.title} delay={index * 0.06}>
              <article className="h-full rounded-3xl border border-border/70 bg-card p-6">
                <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-accent/15 bg-accent/5 px-3 py-1.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
