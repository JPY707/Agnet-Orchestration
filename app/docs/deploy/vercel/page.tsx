import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deploy on Vercel",
  description: "Production deploy steps and environment variable rules.",
};

export default function VercelDeployPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Deploy (Vercel)</h1>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Production deploy (CLI)</h2>
        <pre className="overflow-x-auto rounded-lg bg-black/40 p-4 text-sm">
          {`cd ~/Projects/go-light-run-deep
npx vercel --prod`}
        </pre>
        <p className="text-sm opacity-90">
          If you see: <code>You are deploying your home directory</code> → that means you are NOT inside the project folder.
          Answer <b>N</b>, then <code>cd</code> into the project and run again.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Env var (canonical base URL)</h2>
        <p className="text-sm opacity-90">
          Use <code>NEXT_PUBLIC_SITE_URL</code> = <code>go-light-run-deep.vercel.app</code> (no https).
          Apply to Production (and Preview if you want consistent previews).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Post-deploy checks</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm opacity-90">
          <li><code>/robots.txt</code> includes the correct <code>Sitemap:</code> URL</li>
          <li><code>/sitemap.xml</code> loads</li>
          <li>OG image works (share preview / openGraph-image)</li>
        </ul>
      </section>
    </div>
  );
}
