import Link from "next/link";

const footerLinks = [
  { label: "Archives", href: "#insights" },
  { label: "Stacks", href: "#stacks" },
  { label: "Labs", href: "#playground" },
  { label: "Newsletter", href: "#newsletter" },
];

export function Footer() {
  return (
    <footer className="mx-auto mt-20 w-[min(960px,92%)] border-t border-white/10 py-10 text-sm text-foreground/60">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.45em]">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Liquid Glass Lab
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.35em]">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="mt-6 text-xs text-foreground/50">
        © {new Date().getFullYear()} Liquid Glass Journal — Crafted on Next.js 15 & Tailwind 4.
      </div>
    </footer>
  );
}
