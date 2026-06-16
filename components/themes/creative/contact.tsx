"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { personal } from "@/lib/data";
import { MagneticButton } from "@/components/magnetic-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

export function CreativeContact() {
  const [submitted, setSubmitted] = useState(false);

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
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="space-y-4"
          >
            {submitted ? (
              <div className="flex h-64 items-center justify-center rounded-2xl border border-fuchsia-500/30 bg-fuchsia-950/20">
                <p className="text-2xl font-bold text-fuchsia-400">Message sent! 🚀</p>
              </div>
            ) : (
              <>
                <Input placeholder="Name" className="border-violet-500/30 bg-violet-950/50 text-white placeholder:text-violet-400" required />
                <Input type="email" placeholder="Email" className="border-violet-500/30 bg-violet-950/50 text-white placeholder:text-violet-400" required />
                <Textarea placeholder="Your message..." className="border-violet-500/30 bg-violet-950/50 text-white placeholder:text-violet-400 min-h-[150px]" required />
                <MagneticButton className="w-full">
                  <button type="submit" className="flex w-full items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 font-bold uppercase tracking-wider">
                    <Send className="h-4 w-4" />
                    Send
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
