"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { navLinks } from "@/lib/data";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/layout/mobile-menu";

export function CreativeNav() {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed top-6 left-1/2 z-40 w-[calc(100%-3rem)] max-w-4xl -translate-x-1/2"
    >
      <div className="flex items-center justify-between rounded-2xl border border-violet-500/20 bg-violet-950/60 px-6 py-3 backdrop-blur-xl">
        <Link href="/creative" className="font-bold text-white">
          SAHIL<span className="text-fuchsia-400">*</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.slice(0, 4).map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-violet-200/70 hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle className="text-white hover:bg-white/10" />
          <MobileMenu theme="creative" />
        </div>
      </div>
    </motion.header>
  );
}
