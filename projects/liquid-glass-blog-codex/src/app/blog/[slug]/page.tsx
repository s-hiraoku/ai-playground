import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getPostBySlug, posts } from "@/data/posts";
import { FloatingShapes } from "@/components/floating-shapes";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.hero],
    },
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content.split(/\n+/);

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden pb-20">
      <FloatingShapes />
      <Navbar />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70" />
      <div className="relative z-10 mx-auto mt-28 w-[min(960px,92%)]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-white/70 backdrop-blur-xl transition hover:border-white/30 hover:text-white"
        >
          ← Back to journal
        </Link>
        <article className="mt-8 overflow-hidden rounded-[32px] border border-white/10 bg-white/10 shadow-[0_35px_80px_rgba(15,23,42,0.4)] backdrop-blur-2xl">
          <div className="relative h-[360px] w-full overflow-hidden">
            <Image
              src={post.hero}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="absolute bottom-6 left-6 flex flex-wrap gap-3">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-6 p-10">
            <header className="space-y-4 text-left">
              <div className="text-xs uppercase tracking-[0.45em] text-foreground/60">
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
                <span className="ml-4 text-foreground/40">{post.readingTime}</span>
              </div>
              <h1 className="text-balance text-4xl font-semibold text-white sm:text-5xl">
                {post.title}
              </h1>
              <p className="max-w-2xl text-sm text-foreground/70">{post.excerpt}</p>
            </header>
            <div className="space-y-5 text-left text-sm leading-7 text-foreground/80">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>
      </div>
      <div className="relative z-10 w-full">
        <Footer />
      </div>
    </div>
  );
}
