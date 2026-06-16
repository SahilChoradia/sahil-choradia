"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/lib/data";
import { Building2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function PremiumExperience() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      experience.forEach((_, i) => {
        gsap.from(`.premium-exp-${i}`, {
          scrollTrigger: {
            trigger: `.premium-exp-${i}`,
            start: "top 85%",
          },
          x: i % 2 === 0 ? -60 : 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative overflow-hidden bg-black py-32 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_70%)]" />
      <div ref={ref} className="relative mx-auto max-w-7xl px-6">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">Experience</p>
        <h2 className="mt-4 text-4xl font-bold md:text-5xl">Professional journey</h2>

        <div className="mt-16 space-y-8">
          {experience.map((exp, i) => (
            <div
              key={exp.company}
              className={`premium-exp-${i} group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.03] to-transparent p-8 transition-all hover:border-indigo-500/30`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-cyan-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20">
                    <Building2 className="h-6 w-6 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold">{exp.company}</h3>
                    <p className="text-white/50">{exp.role}</p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/40">
                  {exp.period}
                </span>
              </div>
              <ul className="relative mt-6 grid gap-3 sm:grid-cols-2">
                {exp.responsibilities.map((r) => (
                  <li key={r} className="flex items-center gap-3 text-sm text-white/50">
                    <span className="h-1 w-1 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
