// app/page.tsx
import Image from "next/image";
import { PricingSection } from "./components/pricing-section";
import { WaitlistForm } from "./components/waitlist-form";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center justify-between gap-10 px-6 py-20 sm:items-start">
        {/* Header */}
        <div className="flex w-full flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Logo"
            width={120}
            height={26}
            priority
          />

          <div className="space-y-3">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50">
              Go Light, Run Deep
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Minimalist and focused. Build an Agent Orchestration OS kit and ship
              it in public.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/docs"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-50 dark:hover:bg-white/10"
            >
              Open Docs →
            </a>
            <a
              href="/login"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-transparent px-5 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-50 dark:hover:bg-white/10"
            >
              Sign In
            </a>
          </div>
        </div>

        {/* Waitlist Section */}
        <section
          id="waitlist"
          className="w-full rounded-2xl border border-zinc-200/60 bg-white/80 p-8 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
            ✉️ Join the Waitlist
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Get early access, updates, and the Agent Orchestration OS kit as it ships.
          </p>

          <div className="mt-6">
            <WaitlistForm />
          </div>
        </section>

        {/* Pricing */}
        <div className="w-full">
          <PricingSection />
        </div>
      </main>
    </div>
  );
}
