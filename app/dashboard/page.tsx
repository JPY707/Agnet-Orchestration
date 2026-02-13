import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/login");
  }

  return (
    <div className="flex min-h-screen w-full flex-1 flex-col items-center p-8 bg-white dark:bg-black text-black dark:text-white">
      <div className="flex w-full max-w-4xl flex-col gap-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <form action="/auth/signout" method="post">
            <button className="rounded-md border border-zinc-200 px-4 py-2 text-sm hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900">
              Sign Out
            </button>
          </form>
        </div>

        <div className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
          <h2 className="text-xl font-semibold">Welcome back!</h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            You are logged in as <span className="font-medium text-black dark:text-white">{user.email}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
