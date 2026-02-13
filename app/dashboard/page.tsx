import { createClient } from "@/utils/supabase/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  // Check Pro Status via Payment table
  // Matching payerEmail with user.email (Simple Entitlement)
  const payment = await prisma.payment.findFirst({
    where: {
      payerEmail: user.email,
      status: "COMPLETED",
    },
    orderBy: { createdAt: "desc" },
  });

  const isPro = !!payment;
  const planName = payment?.plan || "Free";

  return (
    <div className="flex min-h-screen w-full flex-1 flex-col items-center p-8 bg-zinc-50 dark:bg-black text-black dark:text-white">
      <div className="flex w-full max-w-4xl flex-col gap-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <form action="/auth/signout" method="post">
            <button className="rounded-md border border-zinc-200 bg-white px-4 py-2 text-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800 transition-colors shadow-sm">
              Sign Out
            </button>
          </form>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Profile Card */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-50">
              Profile
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Email
                </p>
                <p className="font-medium text-zinc-900 dark:text-zinc-200 mt-1">
                  {user.email}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  User ID
                </p>
                <code className="mt-1 block w-full overflow-x-auto rounded bg-zinc-100 p-2 text-xs text-zinc-600 dark:bg-zinc-950 dark:text-zinc-400">
                  {user.id}
                </code>
              </div>
            </div>
          </div>

          {/* Plan Card */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-50">
              Current Plan
            </h2>
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div
                  className={`px-3 py-1 rounded-full text-sm font-bold shadow-sm ${isPro
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                    }`}
                >
                  {planName}
                </div>
                {isPro && (
                  <span className="flex items-center text-emerald-600 text-sm font-medium dark:text-emerald-400">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Active
                  </span>
                )}
              </div>

              {!isPro ? (
                <div className="space-y-3">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Upgrade to Pro to unlock advanced analytics, unlimited
                    projects, and priority support.
                  </p>
                  <Link
                    href="/#pricing"
                    className="inline-flex text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 hover:underline"
                  >
                    View Pricing →
                  </Link>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Next billing date:{" "}
                    <span className="font-medium text-zinc-900 dark:text-zinc-200">
                      Lifetime Access
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
