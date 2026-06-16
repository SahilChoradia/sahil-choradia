"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { personal, techStack } from "@/lib/data";
import { MagneticButton } from "@/components/magnetic-button";
import { TypingEffect } from "@/components/typing-effect";
import { FloatingParticles } from "@/components/floating-particles";

const icons = ["⚛️", "▲", "🍃", "📦", "🗄️", "✨", "🎬"];

export function ModernHero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--muted))_0%,transparent_60%)]" />
      <FloatingParticles count={30} className="absolute inset-0 h-full w-full" color="rgba(0,0,0,0.15)" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <MapPin className="h-4 w-4" />
          {personal.location}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-[clamp(3rem,10vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
        >
          {personal.firstName}
          <br />
          <span className="text-muted-foreground">{personal.lastName}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 text-2xl font-medium text-muted-foreground md:text-3xl"
        >
          <TypingEffect words={personal.roles} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground"
        >
          {personal.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <MagneticButton>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 text-sm font-medium transition-colors hover:bg-muted"
            >
              View projects
            </a>
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-24 flex flex-wrap gap-6"
        >
          {techStack.map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex items-center gap-2 rounded-full border border-border bg-background/50 px-4 py-2 text-sm backdrop-blur-sm"
            >
              <span>{icons[i % icons.length]}</span>
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
