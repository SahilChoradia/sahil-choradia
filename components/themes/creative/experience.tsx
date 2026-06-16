"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/lib/data";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export function CreativeExperience() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-line", {
        scrollTrigger: { trigger: lineRef.current, start: "top 80%", end: "bottom 20%", scrub: 1 },
        scaleY: 0,
        transformOrigin: "top",
      });
      gsap.from(".exp-block", {
        scrollTrigger: { trigger: lineRef.current, start: "top 70%" },
        x: (i) => (i % 2 === 0 ? -80 : 80),
        opacity: 0,
        stagger: 0.3,
        duration: 1,
        ease: "power3.out",
      });
    }, lineRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="bg-[#0a0014] py-32 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-5xl font-black">
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            Experience
          </span>
        </h2>

        <div ref={lineRef} className="relative mx-auto mt-20 max-w-3xl">
          <div className="exp-line absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-violet-500 via-fuchsia-500 to-cyan-500" />

          {experience.map((exp, i) => (
            <motion.div
              key={exp.company}
              className={`exp-block relative mb-16 flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`w-full max-w-md rounded-2xl border border-violet-500/30 p-8 backdrop-blur-sm ${
                  i % 2 === 0
                    ? "bg-violet-950/50 mr-auto -rotate-1"
                    : "bg-fuchsia-950/50 ml-auto rotate-1"
                }`}
              >
                <span className="font-mono text-xs text-fuchsia-400">{exp.period}</span>
                <h3 className="mt-2 text-2xl font-bold">{exp.company}</h3>
                <p className="text-violet-300">{exp.role}</p>
                <ul className="mt-4 space-y-2">
                  {exp.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-sm text-violet-200/70">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-500" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
