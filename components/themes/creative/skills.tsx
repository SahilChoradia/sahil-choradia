"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills, skillLevels } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function CreativeSkills() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".orbit-item", {
        scrollTrigger: { trigger: containerRef.current, start: "top 80%" },
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
        stagger: { each: 0.5 },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const allSkills = Object.entries(skills);

  return (
    <section id="skills" className="relative overflow-hidden bg-[#0f0020] py-32 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-5xl font-black tracking-tighter">
          Skills<span className="text-fuchsia-500">.</span>
        </h2>

        <div ref={containerRef} className="relative mx-auto mt-20 flex h-[400px] items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full border border-violet-500/20" />
          <div className="absolute h-96 w-96 rounded-full border border-fuchsia-500/10" />
          <div className="z-10 text-center">
            <p className="text-6xl font-black text-violet-500/30">DEV</p>
          </div>
          {allSkills.flatMap(([, items]) => items).slice(0, 8).map((skill, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const radius = 160;
            return (
              <motion.div
                key={skill}
                className="orbit-item absolute"
                style={{
                  left: `calc(50% + ${Math.cos(angle) * radius}px)`,
                  top: `calc(50% + ${Math.sin(angle) * radius}px)`,
                  transform: "translate(-50%, -50%)",
                }}
                whileHover={{ scale: 1.2, zIndex: 10 }}
              >
                <div className="rounded-full border border-fuchsia-500/40 bg-violet-950/80 px-4 py-2 text-sm font-medium backdrop-blur-sm">
                  {skill}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {skillLevels.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-violet-500/20 p-4"
            >
              <div className="flex justify-between text-sm">
                <span>{skill.name}</span>
                <span className="text-fuchsia-400">{skill.level}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-violet-950">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5 }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
