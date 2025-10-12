const stack = [
  {
    title: "Rendering Architecture",
    summary: "Next.js 15 App Router, RSC streaming, Turbopack dev, progressive enhancement with partial hydration.",
    tokens: ["React 19", "Server Actions", "Edge Runtime"],
  },
  {
    title: "Styling & Motion",
    summary: "Tailwind 4 tokens, CSS variables, framer-motion choreographies, glassmorphism heuristics.",
    tokens: ["Tailwind 4", "Framer Motion", "Liquid Glass"],
  },
  {
    title: "Content Delivery",
    summary: "MDX-ready pipeline, ISR + router cache, CDN-aware image optimization, AI summaries in queue.",
    tokens: ["RSC", "MDX Ready", "Vercel Edge"],
  },
  {
    title: "Telemetry",
    summary: "Structured analytics via OpenTelemetry, log streams into ClickHouse, anomaly detection with Edge Functions.",
    tokens: ["OTel", "ClickHouse", "Edge Functions"],
  },
];

export function StackShowcase() {
  return (
    <section
      id="stacks"
      className="relative mx-auto mt-28 w-[min(1040px,92%)] rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl"
    >
      <div className="flex flex-col gap-4 text-center">
        <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
          Our signal stack, composable by default.
        </h2>
        <p className="mx-auto max-w-2xl text-sm text-foreground/70">
          The liquid glass environment pairs translucent surfaces with resilient infrastructure. Every layer is dialed for teams deploying weekly.
        </p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {stack.map((item) => (
          <div
            key={item.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6 text-left shadow-[0_30px_70px_rgba(15,23,42,0.35)] backdrop-blur-xl transition hover:border-white/30"
          >
            <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
              <div className="absolute -left-24 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full bg-accent/50 blur-3xl" />
            </div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm text-foreground/70">{item.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {item.tokens.map((token) => (
                <span
                  key={token}
                  className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.35em] text-white/70"
                >
                  {token}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
