"use client";

import { motion } from "framer-motion";
import { achievements } from "@/lib/data";
import { AnimatedCounter } from "@/components/animated-counter";
import { Award } from "lucide-react";

export function CreativeAchievements() {
  return (
    <section id="achievements" className="relative overflow-hidden bg-[#0f0020] py-32 text-white">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(139,92,246,0.03)_10px,rgba(139,92,246,0.03)_20px)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <h2 className="text-5xl font-black">
          Wins<span className="text-cyan-400">+</span>Awards
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { value: 9, suffix: ".53", label: "CGPA" },
            { value: 6, suffix: "+", label: "Projects" },
            { value: 2, suffix: "+", label: "Certs" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, rotate: i % 2 === 0 ? -5 : 5 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="rounded-2xl border border-cyan-500/20 bg-cyan-950/20 p-8 text-center backdrop-blur-md"
            >
              <p className="text-6xl font-black text-cyan-400">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-cyan-200/50">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              whileHover={{ x: 10 }}
              className={`flex items-center gap-4 rounded-xl border border-violet-500/20 p-6 ${
                i % 2 === 1 ? "md:translate-x-8" : ""
              }`}
            >
              <Award className="h-8 w-8 text-fuchsia-400" />
              <div>
                <h4 className="font-bold">{a.title}</h4>
                <p className="text-sm text-violet-300/60">{a.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
