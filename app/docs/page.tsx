import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Docs Overview",
  description: "OS hub: how to run, ship, verify, and document.",
};

const cards = [
  {
    href: "/docs/getting-started",
    title: "Getting Started",
    desc: "Local run, branch flow, verification, and the operating rhythm.",
  },
  {
    href: "/docs/deploy/vercel",
    title: "Deploy (Vercel)",
    desc: "Production deploy, env vars, and safe redeploy steps.",
  },
  {
    href: "/docs/checklists",
    title: "Checklists",
    desc: "Pre-flight / Post-ship / Release hygiene checklists.",
  },
];

export default function DocsHomePage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Antigravity OS Docs</h1>
        <p className="opacity-80">
          This is the public-facing manual for your orchestration standard:
          build fast, stay safe, and keep everything measurable.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10"
          >
            <div className="text-base font-semibold">{c.title}</div>
            <div className="mt-1 text-sm opacity-80">{c.desc}</div>
          </Link>
        ))}
      </section>

      <section className="rounded-xl border border-white/10 bg-black/20 p-4">
        <div className="text-sm font-semibold">Recommended workflow</div>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm opacity-90">
          <li>Start from Manifest + Memory</li>
          <li>Make a small branch (feat/…)</li>
          <li>Run verification (lint/build/dev)</li>
          <li>Commit → merge to main</li>
          <li>Deploy → validate URLs (robots/sitemap/OG)</li>
          <li>Update changelog + project memory</li>
        </ol>
      </section>
    </div>
  );
}
