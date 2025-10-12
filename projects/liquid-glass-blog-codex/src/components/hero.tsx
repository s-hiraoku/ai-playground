"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const heroHighlights = [
  { label: "Latency Budget", value: "28 ms" },
  { label: "Production Experiments", value: "146" },
  { label: "Weekly Readers", value: "32k" },
];

export function Hero() {
  return (
    <section className="relative mx-auto flex w-[min(1040px,92%)] flex-col gap-12 pt-36 text-center md:pt-40">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-3xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-foreground/70 backdrop-blur-md">
          Liquid Glass Engineering Almanac
        </span>
        <h1 className="mt-8 text-balance text-4xl font-semibold leading-tight text-white drop-shadow-[0_14px_40px_rgba(46,59,89,0.65)] sm:text-5xl md:text-6xl">
          Dive into translucent, kinetic product stories.
        </h1>
        <p className="mt-6 text-balance text-base text-foreground/70 sm:text-lg">
          We chronicle frontier-grade engineering rituals, stacking emerging runtimes with liquid glass aesthetics. Each dispatch covers architecture notes, interaction design, and the kinetic details that make teams legendary.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#insights"
            className="group inline-flex items-center gap-3 rounded-full border border-transparent bg-accent/90 px-6 py-3 text-base font-semibold text-white shadow-[0_18px_45px_rgba(75,38,251,0.45)] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white hover:bg-accent"
          >
            Explore Latest Signals
            <span className="mt-[2px] text-lg">→</span>
          </Link>
          <Link
            href="#playground"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-base font-semibold text-foreground/80 backdrop-blur-xl transition hover:border-white/25 hover:text-white"
          >
            Watch Interactive Labs
          </Link>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25, duration: 0.65, ease: "easeOut" }}
        className="mx-auto flex w-full flex-wrap items-center justify-center gap-6 rounded-3xl border border-white/10 bg-white/10 px-6 py-6 backdrop-blur-2xl sm:px-10"
      >
        {heroHighlights.map((item) => (
          <div key={item.label} className="flex flex-col items-center">
            <span className="text-3xl font-semibold text-white drop-shadow-sm sm:text-4xl">
              {item.value}
            </span>
            <span className="mt-1 text-xs uppercase tracking-[0.4em] text-foreground/60">
              {item.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
