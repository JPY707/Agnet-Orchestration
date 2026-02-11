import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Docs",
  description: "Antigravity OS docs hub for Go Light Run Deep.",
};

const nav = [
  { href: "/docs", label: "Overview" },
  { href: "/docs/getting-started", label: "Getting Started" },
  { href: "/docs/deploy/vercel", label: "Deploy (Vercel)" },
  { href: "/docs/checklists", label: "Checklists" },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <Link href="/" className="text-sm opacity-80 hover:opacity-100">
          ← Home
        </Link>
        <div className="text-sm font-semibold">Docs</div>
      </div>

      <div className="grid gap-8 md:grid-cols-[240px_1fr]">
        <aside className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider opacity-70">
            Navigation
          </div>
          <nav className="flex flex-col gap-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="rounded-xl border border-white/10 bg-white/5 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
