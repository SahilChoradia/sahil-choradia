"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal, education } from "@/lib/data";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export function CreativeAbout() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".creative-card", {
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
        rotateY: 45,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="relative overflow-hidden bg-[#0f0020] py-32 text-white">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-fuchsia-600/10 blur-3xl" />
      <div ref={ref} className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="text-7xl font-black tracking-tighter text-violet-500/20 md:text-9xl">ABOUT</h2>
          <p className="max-w-md text-violet-200/60">{personal.summary}</p>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          <motion.div
            whileHover={{ rotate: -2, scale: 1.02 }}
            className="creative-card col-span-2 rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-900/40 to-fuchsia-900/20 p-10 backdrop-blur-sm"
          >
            <p className="text-3xl font-bold leading-snug">
              &ldquo;Focused on solving real-world problems and building scalable solutions.&rdquo;
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {personal.roles.map((role) => (
                <span key={role} className="rounded-full border border-fuchsia-500/30 px-4 py-1.5 text-sm text-fuchsia-300">
                  {role}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div whileHover={{ rotate: 3 }} className="creative-card rounded-3xl border border-cyan-500/20 bg-cyan-950/30 p-8">
            <p className="font-mono text-xs text-cyan-400">LOCATION</p>
            <p className="mt-2 text-2xl font-bold">{personal.location}</p>
            <p className="mt-6 font-mono text-xs text-cyan-400">EMAIL</p>
            <p className="mt-1 text-sm">{personal.email}</p>
          </motion.div>
        </div>

        <div className="mt-12 space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ x: i % 2 === 0 ? -50 : 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className={`creative-card flex flex-col gap-4 rounded-2xl border border-violet-500/20 p-8 md:flex-row md:items-center md:justify-between ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div>
                <p className="font-mono text-xs text-fuchsia-400">{edu.detail}</p>
                <h3 className="mt-2 text-xl font-bold">{edu.degree}</h3>
                <p className="text-violet-300/60">{edu.institution}</p>
              </div>
              <div className="flex gap-2">
                {edu.coursework.map((c) => (
                  <span key={c} className="rounded-lg bg-violet-600/20 px-3 py-1 text-xs">{c}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
