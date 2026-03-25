"use client";

import { FormEvent, useState } from "react";
import { FadeIn } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { contactLinks, portfolio } from "@/data/portfolio";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );

    setStatus("ready");
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setForm({ name: "", email: "", message: "" });
    }, 150);
  };

  return (
    <section id="contact" className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeIn>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something thoughtful and useful."
            description="For product collaborations, internship opportunities, hackathon teams, or AI-driven builds, the easiest path is right here."
          />
          <div className="mt-8 space-y-4">
            {contactLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-start justify-between gap-2 rounded-2xl border border-border/70 bg-card px-5 py-4 transition hover:border-accent sm:flex-row sm:items-center"
              >
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                  {item.label}
                </span>
                <span className="break-all text-sm text-foreground sm:text-right">{item.value}</span>
              </a>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-xl shadow-stone-200/40 backdrop-blur-xl dark:border-stone-700/70 dark:bg-stone-950/60 dark:shadow-black/20 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-foreground">Name</span>
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="w-full rounded-2xl border border-stone-200/80 bg-white/80 px-4 py-3 text-foreground outline-none transition placeholder:text-stone-400 focus:border-accent focus:ring-4 focus:ring-emerald-200/60 dark:border-stone-700 dark:bg-stone-900/70 dark:placeholder:text-stone-500 dark:focus:ring-emerald-500/15"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-foreground">Email</span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  className="w-full rounded-2xl border border-stone-200/80 bg-white/80 px-4 py-3 text-foreground outline-none transition placeholder:text-stone-400 focus:border-accent focus:ring-4 focus:ring-emerald-200/60 dark:border-stone-700 dark:bg-stone-900/70 dark:placeholder:text-stone-500 dark:focus:ring-emerald-500/15"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="mt-5 block space-y-2">
              <span className="text-sm font-medium text-foreground">Message</span>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                className="w-full rounded-2xl border border-stone-200/80 bg-white/80 px-4 py-3 text-foreground outline-none transition placeholder:text-stone-400 focus:border-accent focus:ring-4 focus:ring-emerald-200/60 dark:border-stone-700 dark:bg-stone-900/70 dark:placeholder:text-stone-500 dark:focus:ring-emerald-500/15"
                placeholder="Tell me a bit about your idea or opportunity."
              />
            </label>
            <p className="mt-4 text-sm text-stone-500 dark:text-stone-400">
              This opens your email app with the message pre-filled so you can send it right away.
            </p>
            {status === "ready" ? (
              <p className="mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                Your email app should open with the message ready to send.
              </p>
            ) : null}
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 via-accent to-orange-400 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:shadow-glow sm:w-auto"
            >
              Send Message
            </button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
