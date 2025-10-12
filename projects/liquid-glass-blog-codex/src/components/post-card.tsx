"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type { Post } from "@/data/posts";

export function PostCard({ post, index }: { post: Post; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-5 text-left shadow-[0_30px_80px_rgba(15,23,42,0.35)] backdrop-blur-2xl"
    >
      <div className="relative mb-4 overflow-hidden rounded-2xl">
        <Image
          src={post.hero}
          alt={post.title}
          width={720}
          height={480}
          className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/15 px-3 py-1 text-[10px]">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <time className="text-xs uppercase tracking-[0.45em] text-foreground/60">
          {new Date(post.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </time>
        <h3 className="text-2xl font-semibold text-white">
          {post.title}
        </h3>
        <p className="text-sm text-foreground/70">{post.excerpt}</p>
      </div>
      <div className="mt-6 flex items-center justify-between text-xs text-foreground/60">
        <span>{post.readingTime}</span>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-white/80 transition hover:border-transparent hover:bg-accent/80 hover:text-white"
        >
          Read
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent blur-sm" />
      </div>
    </motion.article>
  );
}
