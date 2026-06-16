"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills, skillLevels } from "@/lib/data";
import { TextReveal } from "@/components/text-reveal";

gsap.registerPlugin(ScrollTrigger);

export function ModernSkills() {
  const orbsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skill-orb",
        { scale: 0, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          scrollTrigger: { trigger: orbsRef.current, start: "top 80%" },
          stagger: 0.08,
          duration: 0.6,
          ease: "back.out(1.7)",
        }
      );
    }, orbsRef);
    return () => ctx.revert();
  }, []);

  const allSkills = Object.entries(skills);

  return (
    <section id="skills" className="py-32">
      <div className="mx-auto max-w-6xl px-6">
        <TextReveal as="h2" className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Skills
        </TextReveal>
        <TextReveal as="h3" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl" delay={0.1}>
          Tools & technologies I work with
        </TextReveal>

        <div ref={orbsRef} className="mt-16 flex flex-wrap justify-center gap-4">
          {allSkills.flatMap(([, items]) =>
            items.map((skill) => (
              <motion.div
                key={skill}
                whileHover={{ scale: 1.08, y: -4 }}
                className="skill-orb flex h-24 w-24 items-center justify-center rounded-full border border-border bg-muted/30 text-center text-xs font-medium backdrop-blur-sm md:h-28 md:w-28 md:text-sm"
              >
                {skill}
              </motion.div>
            ))
          )}
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {skillLevels.map((skill) => (
            <div key={skill.name} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{skill.name}</span>
                <span className="text-muted-foreground">{skill.level}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="h-full rounded-full bg-foreground"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
