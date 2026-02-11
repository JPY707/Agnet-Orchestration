import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Getting Started",
  description: "Local run, branch flow, and verification routine.",
};

export default function GettingStartedPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Getting Started</h1>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Local run</h2>
        <pre className="overflow-x-auto rounded-lg bg-black/40 p-4 text-sm">
          {`cd ~/Projects/go-light-run-deep
npm install
npm run dev`}
        </pre>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Branch workflow (safe & repeatable)</h2>
        <pre className="overflow-x-auto rounded-lg bg-black/40 p-4 text-sm">
          {`git checkout main
git pull  # (when remote exists)
git checkout -b feat/<topic>

# work...
npm run lint
npm run build

git add -A
git commit -m "feat: <message>"

git checkout main
git merge --no-ff feat/<topic>
git branch -d feat/<topic>`}
        </pre>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Verification standard</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm opacity-90">
          <li><code>npm run lint</code> must be clean</li>
          <li><code>npm run build</code> must pass</li>
          <li>Deploy and check <code>/robots.txt</code>, <code>/sitemap.xml</code>, OG image</li>
        </ul>
      </section>
    </div>
  );
}
