"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personal, socialLinks } from "@/lib/data";
import { TextReveal } from "@/components/text-reveal";
import { MagneticButton } from "@/components/magnetic-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Code2, Share2, Loader2, CheckCircle2 } from "lucide-react";

const iconMap = { mail: Mail, github: Code2, linkedin: Share2 };

export function ModernContact() {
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
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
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
            className="space-y-5 rounded-2xl border border-border bg-background p-8"
          >
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                <p className="mt-4 text-lg font-medium">Message sent!</p>
                <p className="mt-2 text-muted-foreground">I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="m-name">Full Name *</Label>
                    <Input id="m-name" name="name" placeholder="Your name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="m-email">Email *</Label>
                    <Input id="m-email" name="email" type="email" placeholder="you@email.com" required />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="m-phone">Phone Number *</Label>
                    <Input id="m-phone" name="phone" type="tel" placeholder="+91 8879241607" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="m-company">Company</Label>
                    <Input id="m-company" name="company" placeholder="Optional" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="m-message">Message *</Label>
                  <Textarea id="m-message" name="message" placeholder="Tell me about your project..." required />
                </div>
                {error && (
                  <p className="text-sm text-red-500 bg-red-500/10 rounded-lg p-3 border border-red-500/20">{error}</p>
                )}
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full rounded-xl bg-foreground py-4 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {isLoading ? "Sending..." : "Send Message"}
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
