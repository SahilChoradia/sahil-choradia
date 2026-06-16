"use client";

import { motion } from "framer-motion";
import { achievements } from "@/lib/data";
import { TextReveal } from "@/components/text-reveal";
import { AnimatedCounter } from "@/components/animated-counter";
import { Award } from "lucide-react";

export function ModernAchievements() {
  return (
    <section id="achievements" className="py-32">
      <div className="mx-auto max-w-6xl px-6">
        <TextReveal as="h2" className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Achievements
        </TextReveal>
        <TextReveal as="h3" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl" delay={0.1}>
          Milestones & recognition
        </TextReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="glass rounded-2xl p-8 text-center"
          >
            <p className="text-5xl font-bold">
              <AnimatedCounter value={9} suffix=".53" />
            </p>
            <p className="mt-2 text-sm text-muted-foreground">B.Sc IT CGPA</p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} className="glass rounded-2xl p-8 text-center">
            <p className="text-5xl font-bold">
              <AnimatedCounter value={6} suffix="+" />
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Projects Built</p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} className="glass rounded-2xl p-8 text-center">
            <p className="text-5xl font-bold">
              <AnimatedCounter value={2} suffix="+" />
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Certifications</p>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {achievements.map((a) => (
            <motion.div
              key={a.title}
              whileHover={{ y: -4 }}
              className="flex items-start gap-4 rounded-2xl border border-border p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">{a.title}</h4>
                <p className="text-sm text-muted-foreground">{a.issuer} · {a.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
