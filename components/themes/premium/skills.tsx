"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills, skillLevels } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function PremiumSkills() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-orb-premium", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        scale: 0.5,
        opacity: 0,
        stagger: { amount: 0.8, from: "center" },
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const categories = Object.entries(skills);

  return (
    <section id="skills" className="bg-black py-32 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-400">Skills</p>
        <h2 className="mt-4 text-4xl font-bold md:text-5xl">Technical expertise</h2>

        <div ref={ref} className="mt-16 flex flex-wrap justify-center gap-6">
          {categories.flatMap(([, items]) =>
            items.map((skill) => (
              <motion.div
                key={skill}
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 0 40px rgba(99,102,241,0.3)",
                }}
                className="skill-orb-premium flex h-28 w-28 items-center justify-center rounded-full border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 text-center text-sm font-medium backdrop-blur-sm md:h-32 md:w-32"
              >
                {skill}
              </motion.div>
            ))
          )}
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {categories.map(([category, items]) => (
            <div key={category} className="glass rounded-2xl p-6">
              <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-white/40">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {skillLevels.map((skill) => (
            <div key={skill.name} className="glass rounded-xl p-4">
              <div className="flex justify-between text-sm">
                <span>{skill.name}</span>
                <span className="text-indigo-400">{skill.level}%</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
