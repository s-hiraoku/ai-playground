export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  hero: string;
  content: string;
};

export const posts: Post[] = [
  {
    slug: "edge-ai-in-production",
    title: "Deploying Edge AI with Serverless GPUs",
    excerpt:
      "Build a fault-tolerant edge inference pipeline on top of serverless GPUs, streaming observability in real time.",
    date: "2025-09-18",
    readingTime: "9 min read",
    tags: ["AI", "Edge", "Observability"],
    hero:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
    content:
      "Layer zero devices now demand AI copilots. We explore multi-region GPU colocation and wasm filters that keep latency sub-30ms even at scale.",
  },
  {
    slug: "liquid-glass-design-system",
    title: "Crafting a Liquid Glass Design System",
    excerpt:
      "Guidelines and primitives for building translucent, depth-rich UI that still performs at 120fps.",
    date: "2025-08-02",
    readingTime: "11 min read",
    tags: ["Design", "UI", "Performance"],
    hero:
      "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=1600&q=80",
    content:
      "We consolidate blur layers, additive lighting, and GPU-friendly gradients into an approachable design kit for teams shipping quickly.",
  },
  {
    slug: "temporal-graphql-platform",
    title: "Temporal GraphQL: Rethinking Subscriptions",
    excerpt:
      "An event-sourced GraphQL runtime that treats time as a first-class directive for client experiences.",
    date: "2025-06-11",
    readingTime: "7 min read",
    tags: ["GraphQL", "Realtime"],
    hero:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    content:
      "Temporal fragments unlock deterministic UX without drowning clients in redundant websockets. We prototype a scheduler-aware gateway.",
  },
  {
    slug: "rust-wasm-build-chain",
    title: "Rust Wasm Build Chains that Scale",
    excerpt:
      "Keep your wasm artifact pipeline modular, reproducible, and ready for million-user rollouts.",
    date: "2025-04-29",
    readingTime: "8 min read",
    tags: ["Rust", "Wasm", "Tooling"],
    hero:
      "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1600&q=80",
    content:
      "We benchmark new componentized builds, caching heuristics, and when to lean on WASI for portable compute.",
  },
  {
    slug: "neon-database-tuning",
    title: "Neon Vector Database Tuning",
    excerpt:
      "An opinionated take on self-tuning vector search with Postgres-compatible storage engines.",
    date: "2025-03-10",
    readingTime: "6 min read",
    tags: ["Databases", "Vectors"],
    hero:
      "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1600&q=80",
    content:
      "Vector indexes don’t have to drift. We wire adaptive sampling to Postgres extensions and keep recall at 0.98 across workloads.",
  },
  {
    slug: "micro-frontends-on-the-edge",
    title: "Micro-frontends on the Edge",
    excerpt:
      "Orchestrate micro-frontends, edge caches, and design systems without melting the DX.",
    date: "2025-01-22",
    readingTime: "10 min read",
    tags: ["Frontend", "Edge"],
    hero:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1600&q=80",
    content:
      "Using RSC boundaries, module federation, and CDN workers, we let product squads iterate without stepping on each other’s toes.",
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}
