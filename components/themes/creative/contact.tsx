"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personal } from "@/lib/data";
import { MagneticButton } from "@/components/magnetic-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2 } from "lucide-react";

export function CreativeContact() {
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
    <section id="contact" className="relative bg-[#0a0014] py-32 text-white">
      <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-900/20 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[clamp(3rem,10vw,8rem)] font-black leading-none tracking-tighter"
        >
          SAY
          <br />
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            HELLO
          </span>
        </motion.h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-xl text-violet-200/60">
              Ready to collaborate on something extraordinary?
            </p>
            <div className="space-y-4 font-mono text-sm">
              <p><span className="text-fuchsia-400">email →</span> {personal.email}</p>
              <p><span className="text-fuchsia-400">phone →</span> {personal.phone}</p>
              <p><span className="text-fuchsia-400">loc →</span> {personal.location}</p>
            </div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {submitted ? (
              <div className="flex h-64 items-center justify-center rounded-2xl border border-fuchsia-500/30 bg-fuchsia-950/20">
                <p className="text-2xl font-bold text-fuchsia-400">Message sent! 🚀</p>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input id="c-name" name="name" placeholder="Name *" className="border-violet-500/30 bg-violet-950/50 text-white placeholder:text-violet-400" required />
                  <Input id="c-email" name="email" type="email" placeholder="Email *" className="border-violet-500/30 bg-violet-950/50 text-white placeholder:text-violet-400" required />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input id="c-phone" name="phone" type="tel" placeholder="Phone Number *" className="border-violet-500/30 bg-violet-950/50 text-white placeholder:text-violet-400" required />
                  <Input id="c-company" name="company" placeholder="Company (Optional)" className="border-violet-500/30 bg-violet-950/50 text-white placeholder:text-violet-400" />
                </div>
                <Textarea id="c-message" name="message" placeholder="Your message..." className="border-violet-500/30 bg-violet-950/50 text-white placeholder:text-violet-400 min-h-[150px]" required />
                {error && (
                  <p className="text-sm text-red-400 bg-red-400/10 rounded-lg p-3 border border-red-400/20">{error}</p>
                )}
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 font-bold uppercase tracking-wider disabled:opacity-50"
                  >
                    {isLoading ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="h-4 w-4" /> Send</>
                    )}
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
