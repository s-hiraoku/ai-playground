import { Sparkles, Waves, Command, Cpu } from "lucide-react";

const labs = [
  {
    title: "Holographic UI Kit",
    description:
      "Blend depth-simulated glass panes with tactile haptics. Explore how we layer blur, bloom, and responsive lighting cues.",
    icon: Sparkles,
    badge: "Glass Kit",
  },
  {
    title: "Command Mesh",
    description:
      "Prototype command palettes synced across clients via server actions. Audio-to-command translation ships next quarter.",
    icon: Command,
    badge: "DX",
  },
  {
    title: "Edge Shader Lab",
    description:
      "Experiment with WebGL shader graphs that pre-render liquid caustics for Next.js streaming routes.",
    icon: Waves,
    badge: "Edge",
  },
  {
    title: "AI Pair Ops",
    description:
      "Observability copilots triage incidents with us. We autosummarize traces, patch pipelines, and surface learnings weekly.",
    icon: Cpu,
    badge: "AI Ops",
  },
];

export function PlaygroundHighlights() {
  return (
    <section
      id="playground"
      className="relative mx-auto mt-28 w-[min(1040px,92%)]"
    >
      <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="rounded-[32px] border border-white/10 bg-white/10 p-6 backdrop-blur-2xl">
          <h2 className="text-3xl font-semibold text-white">
            Interactive labs and motion studies.
          </h2>
          <p className="mt-4 text-sm text-foreground/70">
            The playground captures speculative prototypes before they ship. Watch the gradients ripple, inspect component APIs, and remix experiments for your team.
          </p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-4 text-left shadow-[0_30px_60px_rgba(15,23,42,0.4)]">
            <p className="text-xs uppercase tracking-[0.45em] text-foreground/60">
              Coming Soon
            </p>
            <p className="mt-2 text-sm text-foreground/70">
              Liquid glass component library packaged as a `npm create glass-ui` starter.
            </p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {labs.map(({ title, description, icon: Icon, badge }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl transition hover:border-white/25"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.45em] text-foreground/60">
                <span>{badge}</span>
                <Icon className="h-5 w-5 text-white/80 transition group-hover:scale-110" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm text-foreground/70">{description}</p>
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-transparent" />
                <div className="absolute -bottom-16 right-[-40px] h-32 w-32 rounded-full bg-accent-soft/30 blur-3xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
