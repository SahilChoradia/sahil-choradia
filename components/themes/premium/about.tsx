"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { personal, education } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function PremiumAbout() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".premium-about-card", {
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
        y: 80,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="relative bg-black py-32 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-400">About</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Engineering with intent
            </h2>
          </div>
          <p className="max-w-md text-white/40">{personal.summary}</p>
        </div>

        <div ref={ref} className="mt-16 grid gap-6 lg:grid-cols-12">
          <div className="premium-about-card glass col-span-12 rounded-2xl p-8 lg:col-span-7">
            <p className="text-2xl font-light leading-relaxed text-white/80">
              &ldquo;{personal.tagline}&rdquo;
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {personal.roles.map((role) => (
                <div key={role} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-white/40">Role</p>
                  <p className="mt-1 font-medium">{role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="premium-about-card glass col-span-12 rounded-2xl p-8 lg:col-span-5">
            <p className="text-sm text-white/40">Contact</p>
            <p className="mt-4 text-lg">{personal.email}</p>
            <p className="mt-2 text-white/60">{personal.phone}</p>
            <p className="mt-2 text-white/60">{personal.location}</p>
          </div>

          {education.map((edu) => (
            <motion.div
              key={edu.degree}
              whileHover={{ borderColor: "rgba(99,102,241,0.4)" }}
              className="premium-about-card glass col-span-12 rounded-2xl border border-white/10 p-8 md:col-span-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-indigo-400">{edu.detail}</p>
                  <h3 className="mt-2 text-xl font-semibold">{edu.degree}</h3>
                  <p className="mt-1 text-white/40">{edu.institution}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                {edu.coursework.map((c) => (
                  <span key={c} className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">{c}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
