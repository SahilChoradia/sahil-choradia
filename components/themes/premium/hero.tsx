"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { personal, techStack } from "@/lib/data";
import { MagneticButton } from "@/components/magnetic-button";
import { TypingEffect } from "@/components/typing-effect";
import { FloatingParticles } from "@/components/floating-particles";
import { ArrowRight, Sparkles } from "lucide-react";

export function PremiumHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    tl.from(".premium-hero-line", { scaleX: 0, duration: 1.2, ease: "power3.inOut" })
      .from(".premium-hero-text", { y: 80, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out" }, "-=0.6")
      .from(".premium-hero-cta", { y: 30, opacity: 0, duration: 0.8 }, "-=0.4");
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.3),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_60%,rgba(6,182,212,0.15),transparent)]" />
        <FloatingParticles count={35} className="absolute inset-0 h-full w-full" color="rgba(99, 102, 241, 0.5)" />
      </div>

      <motion.div style={{ y, opacity }} className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-24 pb-20">
        <div className="premium-hero-line mb-8 h-px w-24 origin-left bg-gradient-to-r from-indigo-500 to-cyan-400" />

        <div className="premium-hero-text flex items-center gap-2 text-sm text-indigo-300">
          <Sparkles className="h-4 w-4" />
          {personal.location}
        </div>

        <h1 className="premium-hero-text mt-6 text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.03em]">
          <span className="block bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            {personal.firstName}
          </span>
          <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            {personal.lastName}
          </span>
        </h1>

        <div className="premium-hero-text mt-8 text-2xl text-white/50 md:text-3xl">
          <TypingEffect words={personal.roles} className="text-white/80" />
        </div>

        <p className="premium-hero-text mt-8 max-w-2xl text-lg leading-relaxed text-white/40">
          {personal.tagline}
        </p>

        <div className="premium-hero-cta mt-12 flex flex-wrap gap-4">
          <MagneticButton>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-medium text-white/80 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white"
            >
              Explore work
            </a>
          </MagneticButton>
        </div>

        <div className="premium-hero-cta mt-24 grid grid-cols-4 gap-4 md:grid-cols-7">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + i * 0.1 }}
              whileHover={{ y: -6, borderColor: "rgba(99,102,241,0.5)" }}
              className="glass rounded-xl p-4 text-center text-xs font-medium text-white/60 md:text-sm"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
