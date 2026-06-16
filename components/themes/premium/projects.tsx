"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";
import { ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function PremiumProjects() {
  const [filter, setFilter] = useState("all");
  const ref = useRef<HTMLDivElement>(null);
  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".premium-project", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 100,
        opacity: 0,
        rotateX: 15,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, [filter]);

  return (
    <section id="projects" className="relative bg-black py-32 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.08),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">Projects</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">Featured work</h2>
          </div>
          <div className="flex gap-2">
            {["all", "fullstack", "frontend"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2 text-sm capitalize transition-all ${
                  filter === f
                    ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-white"
                    : "border border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} className="mt-16 grid gap-8 md:grid-cols-2" style={{ perspective: "1200px" }}>
          {filtered.map((project) => {
            const card = (
              <motion.article
                className="premium-project group relative overflow-hidden rounded-2xl border border-white/10"
                whileHover={{ y: -12 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div
                    className="absolute top-4 right-4 h-3 w-3 rounded-full"
                    style={{ backgroundColor: project.color, boxShadow: `0 0 20px ${project.color}` }}
                  />
                </div>
                <div className="glass border-t border-white/10 p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{project.title}</h3>
                      <p className="text-sm text-white/40">{project.subtitle}</p>
                    </div>
                    {project.url && (
                      <ExternalLink className="h-5 w-5 text-white/30 transition-colors group-hover:text-indigo-400" />
                    )}
                  </div>
                  <p className="mt-3 text-sm text-white/50">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );

            return project.url ? (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {card}
              </a>
            ) : (
              <div key={project.id}>{card}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
