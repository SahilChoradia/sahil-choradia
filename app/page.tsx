"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Layers, Crown } from "lucide-react";
import { themes, personal } from "@/lib/data";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandMenu } from "@/components/command-menu";

const icons = { modern: Sparkles, creative: Layers, premium: Crown };

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <CommandMenu />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--muted))_0%,transparent_50%)]" />

      <header className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <p className="text-sm font-semibold tracking-tight">
          {personal.firstName} {personal.lastName}
        </p>
        <ThemeToggle />
      </header>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl flex-col justify-center px-6 pb-20 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Portfolio · 3 Unique Experiences
          </p>
          <h1 className="mt-6 text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[1.05] tracking-tight">
            Choose your
            <br />
            <span className="bg-gradient-to-r from-foreground via-foreground/70 to-muted-foreground bg-clip-text text-transparent">
              visual journey
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Three distinct homepage designs crafted for recruiters, founders, and creative teams.
            Press <kbd className="rounded border border-border px-1.5 py-0.5 text-xs font-mono">⌘K</kbd> to navigate.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {themes.map((theme, i) => {
            const Icon = icons[theme.id as keyof typeof icons];
            return (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              >
                <Link href={theme.href} className="group block">
                  <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-foreground/20 hover:shadow-2xl">
                    <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-0 transition-opacity group-hover:opacity-10`} />
                    <div className="relative">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="mt-6 text-2xl font-bold">{theme.name}</h2>
                      <p className="mt-2 text-sm text-muted-foreground">{theme.description}</p>
                      <div className="mt-6 flex items-center gap-2 text-sm font-medium">
                        Explore
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
