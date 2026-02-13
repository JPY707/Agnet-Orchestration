import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Operating system for agents.",
};

export default function BlogIndex() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <section className="w-full max-w-3xl px-6 py-24">
        <div className="mb-12 flex items-center justify-between">
          <h1 className="text-4xl font-bold text-black dark:text-white">Blog</h1>
          <Link href="/" className="text-sm text-zinc-500 hover:text-black dark:hover:text-white">← Home</Link>
        </div>

        <div className="flex flex-col gap-8">
          <Link href="/blog/hello-world" className="group block">
            <article className="space-y-3 border-b border-zinc-200 dark:border-zinc-800 pb-8 transition-opacity hover:opacity-70">
              <h2 className="text-2xl font-semibold text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Hello World: Go Light, Run Deep
              </h2>
              <time className="block text-sm text-zinc-500">February 13, 2026</time>
              <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                The philosophy behind minimalist agent orchestration. Why we chose to build an OS kit instead of another framework.
              </p>
            </article>
          </Link>
        </div>
      </section>
    </div>
  );
}
