"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personal, socialLinks } from "@/lib/data";
import { MagneticButton } from "@/components/magnetic-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Code2, Share2, Send, Loader2, CheckCircle2 } from "lucide-react";

const iconMap = { mail: Mail, github: Code2, linkedin: Share2 };

export function PremiumContact() {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      company: formData.get("company") as string,
      message: formData.get("message") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        if (err.details?.fieldErrors) {
          const msg = Object.values(err.details.fieldErrors).flat().join(", ");
          throw new Error(msg);
        }
        throw new Error(err.error || "Failed to send message");
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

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
            onSubmit={handleSubmit}
            className="glass lg:col-span-3 rounded-2xl p-8"
          >
            {submitted ? (
              <div className="flex h-64 flex-col items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400">
                  <CheckCircle2 className="h-8 w-8 text-white" />
                </div>
                <p className="mt-6 text-xl font-semibold">Message Sent!</p>
                <p className="mt-2 text-white/40">Thanks! I&apos;ll respond within 24 hours.</p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="p-name" className="text-white/60">Full Name *</Label>
                    <Input id="p-name" name="name" placeholder="John Doe" className="border-white/10 bg-white/5 text-white placeholder:text-white/30" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="p-email" className="text-white/60">Email *</Label>
                    <Input id="p-email" name="email" type="email" placeholder="john@email.com" className="border-white/10 bg-white/5 text-white placeholder:text-white/30" required />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="p-phone" className="text-white/60">Phone Number *</Label>
                    <Input id="p-phone" name="phone" type="tel" placeholder="+91 8879241607" className="border-white/10 bg-white/5 text-white placeholder:text-white/30" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="p-company" className="text-white/60">Company</Label>
                    <Input id="p-company" name="company" placeholder="Acme Inc. (Optional)" className="border-white/10 bg-white/5 text-white placeholder:text-white/30" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p-message" className="text-white/60">Message *</Label>
                  <Textarea id="p-message" name="message" placeholder="Tell me about your project..." className="border-white/10 bg-white/5 text-white placeholder:text-white/30 min-h-[140px]" required />
                </div>
                {error && (
                  <p className="text-sm text-red-400 bg-red-400/10 rounded-lg p-3 border border-red-400/20">{error}</p>
                )}
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 py-4 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="h-4 w-4" /> Send Message</>
                    )}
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
