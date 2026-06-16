"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personal, socialLinks } from "@/lib/data";
import { MagneticButton } from "@/components/magnetic-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Code2, Share2, Send } from "lucide-react";

const iconMap = { mail: Mail, github: Code2, linkedin: Share2 };

export function PremiumContact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="relative overflow-hidden bg-black py-32 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">Contact</p>
          <h2 className="mt-4 text-4xl font-bold md:text-6xl">
            Let&apos;s create something
            <span className="block bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              extraordinary
            </span>
          </h2>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-2">
            <p className="text-white/40">
              Open to internships, collaborations, and full-time opportunities.
            </p>
            <div className="space-y-4">
              <p className="text-lg">{personal.email}</p>
              <p className="text-white/60">{personal.phone}</p>
              <p className="text-white/60">{personal.location}</p>
            </div>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon as keyof typeof iconMap] ?? Mail;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10"
                    aria-label={link.label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <motion.form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="glass lg:col-span-3 rounded-2xl p-8"
          >
            {submitted ? (
              <div className="flex h-64 flex-col items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400">
                  <Send className="h-6 w-6 text-white" />
                </div>
                <p className="mt-6 text-xl font-semibold">Thank you!</p>
                <p className="mt-2 text-white/40">I&apos;ll respond within 24 hours.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="p-name" className="text-white/60">Name</Label>
                    <Input id="p-name" placeholder="John Doe" className="border-white/10 bg-white/5 text-white placeholder:text-white/30" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="p-email" className="text-white/60">Email</Label>
                    <Input id="p-email" type="email" placeholder="john@email.com" className="border-white/10 bg-white/5 text-white placeholder:text-white/30" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p-message" className="text-white/60">Message</Label>
                  <Textarea id="p-message" placeholder="Tell me about your project..." className="border-white/10 bg-white/5 text-white placeholder:text-white/30 min-h-[140px]" required />
                </div>
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 py-4 font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </MagneticButton>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
