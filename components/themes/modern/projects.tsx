"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";
import { TextReveal } from "@/components/text-reveal";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const filters = ["all", "fullstack", "frontend"];

export function ModernProjects() {
  const [filter, setFilter] = useState("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { y: 60, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          scrollTrigger: { trigger: gridRef.current, start: "top 80%" },
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [filter]);

  return (
    <section id="projects" className="border-y border-border bg-muted/20 py-32">
      <div className="mx-auto max-w-6xl px-6">
        <TextReveal as="h2" className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Projects
        </TextReveal>
        <TextReveal as="h3" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl" delay={0.1}>
          Selected work
        </TextReveal>

        <div className="mt-8 flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm capitalize transition-colors ${
                filter === f ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="mt-12 grid gap-8 md:grid-cols-2">
          {filtered.map((project) => {
            const card = (
              <motion.article
                className="project-card group relative overflow-hidden rounded-2xl border border-border bg-background"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xl font-semibold">{project.title}</h4>
                      <p className="text-sm text-muted-foreground">{project.subtitle}</p>
                    </div>
                    {project.url && (
                      <ExternalLink className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    )}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary">{t}</Badge>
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
