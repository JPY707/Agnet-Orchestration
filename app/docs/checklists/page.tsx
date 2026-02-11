import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checklists",
  description: "Pre-flight and post-ship checklists for a safe ship rhythm.",
};

export default function ChecklistsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Checklists</h1>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Pre-flight (before commit)</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm opacity-90">
          <li>Small scope (one feature / one intent)</li>
          <li><code>npm run lint</code> clean</li>
          <li><code>npm run build</code> passes</li>
          <li>UI sanity check in dev</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Post-ship (after deploy)</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm opacity-90">
          <li>Open production URL</li>
          <li>Check <code>/robots.txt</code>, <code>/sitemap.xml</code>, OG image</li>
          <li>Update changelog + project memory</li>
        </ul>
      </section>
    </div>
  );
}
