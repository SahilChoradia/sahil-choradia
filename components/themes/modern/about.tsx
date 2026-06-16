"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal, education } from "@/lib/data";
import { TextReveal } from "@/components/text-reveal";
import { GraduationCap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function ModernAbout() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".edu-item",
        { x: -30, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          scrollTrigger: { trigger: timelineRef.current, start: "top 80%" },
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
        }
      );
    }, timelineRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="py-32">
      <div className="mx-auto max-w-6xl px-6">
        <TextReveal as="h2" className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          About
        </TextReveal>
        <TextReveal as="h3" className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl" delay={0.1}>
          Crafting digital experiences with precision and purpose.
        </TextReveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-muted/30 p-8">
            <p className="text-lg leading-relaxed text-muted-foreground">{personal.summary}</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Location", value: personal.location },
                { label: "Email", value: personal.email },
                { label: "Phone", value: personal.phone },
                { label: "Status", value: "Open to opportunities" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-border/50 bg-background p-4">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{item.label}</p>
                  <p className="mt-1 text-sm font-medium">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div ref={timelineRef} className="space-y-6">
            <h4 className="flex items-center gap-2 text-lg font-semibold">
              <GraduationCap className="h-5 w-5" />
              Education
            </h4>
            {education.map((edu) => (
              <div key={edu.degree} className="edu-item rounded-2xl border border-border p-6 transition-colors hover:bg-muted/20">
                <p className="text-sm text-muted-foreground">{edu.institution}</p>
                <p className="mt-1 font-semibold">{edu.degree}</p>
                <p className="mt-1 text-sm text-muted-foreground">{edu.detail}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {edu.coursework.map((c) => (
                    <span key={c} className="rounded-full bg-muted px-3 py-1 text-xs">{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
