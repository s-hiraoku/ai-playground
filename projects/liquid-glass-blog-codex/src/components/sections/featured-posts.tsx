import { PostCard } from "@/components/post-card";
import { posts } from "@/data/posts";

export function FeaturedPosts() {
  return (
    <section
      id="insights"
      className="relative mx-auto mt-24 w-[min(1080px,92%)] space-y-10"
    >
      <div className="flex flex-col gap-4 text-center">
        <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-foreground/70 backdrop-blur-xl">
          Research Signals
        </span>
        <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
          Fresh drops from the engineering lab.
        </h2>
        <p className="mx-auto max-w-2xl text-sm text-foreground/70">
          Every essay packages architecture diagrams, interaction micro-states, and the changelog that made it real. Unlock the gradients, the blur layers, and the metrics.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {posts.map((post, index) => (
          <PostCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </section>
  );
}
