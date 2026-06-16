"use client";

import { motion } from "framer-motion";
import { achievements } from "@/lib/data";
import { AnimatedCounter } from "@/components/animated-counter";
import { Award } from "lucide-react";

export function PremiumAchievements() {
  return (
    <section id="achievements" className="bg-black py-32 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-400">Achievements</p>
        <h2 className="mt-4 text-4xl font-bold md:text-5xl">Recognition & milestones</h2>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { value: 9, suffix: ".53", label: "B.Sc IT CGPA", color: "from-indigo-500 to-purple-500" },
            { value: 6, suffix: "+", label: "Projects Delivered", color: "from-purple-500 to-pink-500" },
            { value: 2, suffix: "+", label: "Certifications", color: "from-cyan-500 to-blue-500" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -8 }}
              className="glass relative overflow-hidden rounded-2xl p-8 text-center"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5`} />
              <p className="relative text-5xl font-bold">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="relative mt-2 text-sm text-white/40">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {achievements.map((a) => (
            <motion.div
              key={a.title}
              whileHover={{ borderColor: "rgba(99,102,241,0.4)" }}
              className="glass flex items-start gap-4 rounded-2xl p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10">
                <Award className="h-5 w-5 text-indigo-400" />
              </div>
              <div>
                <h4 className="font-semibold">{a.title}</h4>
                <p className="text-sm text-white/40">{a.issuer} · {a.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
