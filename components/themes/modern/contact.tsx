"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personal, socialLinks } from "@/lib/data";
import { TextReveal } from "@/components/text-reveal";
import { MagneticButton } from "@/components/magnetic-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Code2, Share2 } from "lucide-react";

const iconMap = { mail: Mail, github: Code2, linkedin: Share2 };

export function ModernContact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="border-t border-border bg-muted/20 py-32">
      <div className="mx-auto max-w-6xl px-6">
        <TextReveal as="h2" className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Contact
        </TextReveal>
        <TextReveal as="h3" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl" delay={0.1}>
          Let&apos;s build something great
        </TextReveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            {[
              { icon: Mail, label: "Email", value: personal.email },
              { icon: Phone, label: "Phone", value: personal.phone },
              { icon: MapPin, label: "Location", value: personal.location },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="font-medium">{item.value}</p>
                </div>
              </div>
            ))}

            <div className="flex gap-4">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon as keyof typeof iconMap] ?? Mail;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-border transition-colors hover:bg-muted"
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 rounded-2xl border border-border bg-background p-8"
          >
            {submitted ? (
              <div className="py-12 text-center">
                <p className="text-lg font-medium">Message sent!</p>
                <p className="mt-2 text-muted-foreground">I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@email.com" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Tell me about your project..." required />
                </div>
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-foreground py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
                  >
                    Send Message
                  </button>
                </MagneticButton>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
