"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { navLinks } from "@/lib/data";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/layout/mobile-menu";

export function PremiumNav() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.9]);

  return (
    <motion.header
      style={{ backgroundColor: useTransform(bgOpacity, (v) => `rgba(0,0,0,${v})`) }}
      className="fixed top-0 z-40 w-full border-b border-white/5 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/premium" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400" />
          <span className="font-semibold text-white">Sahil Choradia</span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle className="text-white hover:bg-white/10" />
          <MobileMenu theme="premium" />
        </div>
      </div>
    </motion.header>
  );
}
