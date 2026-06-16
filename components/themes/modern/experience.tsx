"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/lib/data";
import { TextReveal } from "@/components/text-reveal";
import { Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function ModernExperience() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-card",
        { y: 50, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
          stagger: 0.2,
          duration: 0.9,
          ease: "power3.out",
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="border-y border-border bg-muted/20 py-32">
      <div className="mx-auto max-w-6xl px-6">
        <TextReveal as="h2" className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Experience
        </TextReveal>
        <TextReveal as="h3" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl" delay={0.1}>
          Where I&apos;ve built & grown
        </TextReveal>

        <div ref={ref} className="relative mt-16 space-y-8">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-border md:block" />
          {experience.map((exp) => (
            <div key={exp.company} className="exp-card relative md:pl-16">
              <div className="absolute left-4 top-8 hidden h-4 w-4 rounded-full border-2 border-foreground bg-background md:block" />
              <div className="rounded-2xl border border-border bg-background p-8 transition-shadow hover:shadow-lg">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold">{exp.company}</h4>
                      <p className="text-muted-foreground">{exp.role}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {exp.responsibilities.map((r) => (
                    <li key={r} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1 w-1 rounded-full bg-foreground" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
