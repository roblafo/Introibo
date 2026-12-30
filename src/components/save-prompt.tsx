"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "@/lib/progress/use-progress";
import { supabaseConfig } from "@/lib/supabase/config";

/** Shown to guests once they have something worth keeping. */
export function SavePrompt() {
  const { ready, account } = useProgress();
  const path = usePathname();
  if (!ready || account || !supabaseConfig) return null;
  return (
    <div className="border-t-2 border-gold bg-vellum px-5 py-5">
      <p className="font-latin text-2xl font-semibold">Keep your progress</p>
      <p className="mt-1">
        For now it is saved only in this browser. Create a free account to keep it, and to carry on
        from your phone. What you have done so far comes with you.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href={`/login?mode=create&next=${encodeURIComponent(path)}`} className="btn btn-solid">
          Create account
        </Link>
        <Link href={`/login?next=${encodeURIComponent(path)}`} className="btn">
          Sign in
        </Link>
      </div>
    </div>
  );
}
