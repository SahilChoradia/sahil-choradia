"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function CreativeProjects() {
  const [filter, setFilter] = useState("all");
  const ref = useRef<HTMLDivElement>(null);
  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".creative-project", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        rotateX: 45,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, [filter]);

  return (
    <section id="projects" className="bg-[#0a0014] py-32 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="text-6xl font-black tracking-tighter">
            PROJECTS
          </h2>
          <div className="flex gap-2">
            {["all", "fullstack", "frontend"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                  filter === f
                    ? "bg-fuchsia-600 text-white"
                    : "border border-violet-500/30 text-violet-300 hover:border-fuchsia-500"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} className="mt-16 grid gap-8 md:grid-cols-2" style={{ perspective: "1000px" }}>
          {filtered.map((project, i) => {
            const card = (
              <motion.article
                className={`creative-project group overflow-hidden rounded-none border-2 border-violet-500/30 ${
                  i % 2 === 1 ? "md:translate-y-12" : ""
                }`}
                whileHover={{ rotateY: 5, rotateX: -5, scale: 1.02 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image src={project.image} alt={project.title} fill className="object-cover transition-transform group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0014] via-transparent to-transparent" />
                  <div
                    className="absolute bottom-4 left-4 h-2 w-2 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                </div>
                <div className="bg-violet-950/50 p-6 backdrop-blur-sm">
                  <h3 className="text-2xl font-black">{project.title}</h3>
                  <p className="font-mono text-xs text-fuchsia-400">{project.subtitle}</p>
                  <p className="mt-3 text-sm text-violet-200/60">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="border border-violet-500/30 px-2 py-0.5 text-xs">{t}</span>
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
