"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { navLinks, personal } from "@/lib/data";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Command } from "lucide-react";

export function ModernNav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 z-40 w-full border-b border-border/50 bg-background/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/modern" className="text-sm font-semibold tracking-tight">
          SC<span className="text-muted-foreground">.</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <kbd className="hidden items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] text-muted-foreground md:inline-flex">
            <Command className="h-3 w-3" />K
          </kbd>
          <ThemeToggle />
          <MobileMenu theme="modern" />
        </div>
      </div>
    </motion.header>
  );
}
