"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

export function Newsletter() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  return (
    <motion.section
      id="newsletter"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative mx-auto mt-28 w-[min(920px,92%)] overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-10 text-center shadow-[0_35px_80px_rgba(15,23,42,0.35)] backdrop-blur-2xl"
    >
      <div className="absolute -left-24 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-accent/30 blur-3xl" />
      <div className="absolute -right-16 top-10 h-32 w-32 rounded-full bg-accent-soft/40 blur-3xl" />
      <div className="relative flex flex-col items-center gap-4 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-foreground/60">
          Weekly dispatch
        </p>
        <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
          Stay ahead of the translucency curve.
        </h2>
        <p className="max-w-2xl text-sm text-foreground/70">
          Receive curated engineering deep dives, interaction heuristics, and downloadable Figma & code experiments every Friday at 09:00 PST.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
        >
          <input
            type="email"
            required
            placeholder="you@team.dev"
            className="w-full rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm text-white placeholder:text-white/40 backdrop-blur-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          />
          <motion.button
            type="submit"
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(75,38,251,0.45)] transition hover:bg-accent/90"
          >
            {status === "success" ? (
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4" />
                Subscribed
              </span>
            ) : status === "submitting" ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Connecting
              </span>
            ) : (
              "Join the list"
            )}
          </motion.button>
        </form>
      </div>
    </motion.section>
  );
}
