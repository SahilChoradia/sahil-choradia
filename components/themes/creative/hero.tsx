"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import { personal, techStack } from "@/lib/data";
import { MagneticButton } from "@/components/magnetic-button";
import { TypingEffect } from "@/components/typing-effect";
import { FloatingParticles } from "@/components/floating-particles";
import { ArrowDown } from "lucide-react";

export function CreativeHero() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;
    const chars = titleRef.current.querySelectorAll(".char");
    gsap.from(chars, {
      y: 120,
      rotateX: -90,
      opacity: 0,
      stagger: 0.03,
      duration: 1,
      ease: "power4.out",
      delay: 0.3,
    });
  }, []);

  const splitText = (text: string) =>
    text.split("").map((char, i) => (
      <span key={i} className="char inline-block" style={{ transformOrigin: "bottom" }}>
        {char === " " ? "\u00A0" : char}
      </span>
    ));

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0a0014] text-white">
      <div className="absolute inset-0 bg-[conic-gradient(from_180deg_at_50%_50%,#7c3aed_0deg,#ec4899_120deg,#06b6d4_240deg,#7c3aed_360deg)] opacity-20 animate-gradient" />
      <FloatingParticles count={50} className="absolute inset-0 h-full w-full" color="rgba(168, 85, 247, 0.6)" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute left-6 top-40 hidden -rotate-90 text-xs uppercase tracking-[0.4em] text-fuchsia-400 md:block"
        >
          Mumbai, India
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 text-fuchsia-400 font-mono text-sm"
            >
              // {personal.roles[0]}
            </motion.p>

            <h1
              ref={titleRef}
              className="text-[clamp(2.5rem,8vw,6rem)] font-black leading-[0.9] tracking-tighter"
              style={{ perspective: "1000px" }}
            >
              {splitText(personal.firstName)}
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                {splitText(personal.lastName)}
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 text-2xl font-light text-violet-200/80"
            >
              <TypingEffect words={personal.roles} className="text-fuchsia-300" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="mt-8 max-w-lg text-violet-200/60"
            >
              {personal.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-block rounded-none bg-gradient-to-r from-violet-600 to-fuchsia-600 px-10 py-4 font-bold uppercase tracking-wider text-white skew-x-[-6deg]"
                >
                  <span className="inline-block skew-x-[6deg]">Let&apos;s Talk</span>
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, rotate: 12, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-violet-600/30 to-fuchsia-600/30 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4 p-8">
              {techStack.map((tech, i) => (
                <motion.div
                  key={tech}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + i * 0.5, repeat: Infinity }}
                  className={`rounded-2xl border border-violet-500/30 bg-violet-950/50 p-4 text-center backdrop-blur-sm ${
                    i % 2 === 0 ? "translate-y-4" : "-translate-y-4"
                  }`}
                >
                  <span className="text-sm font-medium text-violet-100">{tech}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ArrowDown className="h-6 w-6 text-fuchsia-400" />
        </motion.div>
      </div>
    </section>
  );
}
