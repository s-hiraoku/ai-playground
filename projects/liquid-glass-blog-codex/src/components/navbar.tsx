"use client";

import Link from "next/link";
import { Github, Menu, Rss, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Insights", href: "#insights" },
  { label: "Stacks", href: "#stacks" },
  { label: "Playground", href: "#playground" },
  { label: "Newsletter", href: "#newsletter" },
];

export function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-6 z-50 mx-auto flex w-[min(960px,92%)] items-center justify-between rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm text-foreground backdrop-blur-xl shadow-[0_18px_60px_rgba(15,23,42,0.35)]"
    >
      <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-wider uppercase">
        <span className="h-2 w-2 rounded-full bg-accent" />
        Liquid Glass Lab
      </Link>
      <div className="hidden items-center gap-6 md:flex">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group/navlink relative font-medium text-foreground/80 transition hover:text-foreground"
          >
            {link.label}
            <span className="absolute inset-x-1 bottom-[-6px] h-[2px] scale-x-0 rounded-full bg-accent transition-transform duration-200 group-hover/navlink:scale-x-100" />
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <Link
          href="https://github.com"
          target="_blank"
          className="group rounded-full border border-white/10 bg-white/5 p-2 text-foreground/70 transition hover:border-white/20 hover:text-foreground"
        >
          <Github className="h-4 w-4 group-hover:scale-110 transition" />
        </Link>
        <Link
          href="https://twitter.com"
          target="_blank"
          className="group rounded-full border border-white/10 bg-white/5 p-2 text-foreground/70 transition hover:border-white/20 hover:text-foreground"
        >
          <Twitter className="h-4 w-4 group-hover:scale-110 transition" />
        </Link>
        <Link
          href="/feed.xml"
          className="group rounded-full border border-white/10 bg-white/5 p-2 text-foreground/70 transition hover:border-white/20 hover:text-foreground"
        >
          <Rss className="h-4 w-4 group-hover:scale-110 transition" />
        </Link>
        <Link
          href="#newsletter"
          className="hidden rounded-full border border-transparent bg-accent/90 px-4 py-1.5 font-semibold text-white shadow-[0_8px_22px_rgba(89,60,255,0.5)] transition hover:bg-accent md:inline-flex"
        >
          Subscribe
        </Link>
        <button className="inline-flex rounded-full border border-white/10 bg-white/5 p-2 text-foreground/80 transition hover:border-white/20 hover:text-foreground md:hidden">
          <Menu className="h-4 w-4" />
        </button>
      </div>
    </motion.nav>
  );
}
