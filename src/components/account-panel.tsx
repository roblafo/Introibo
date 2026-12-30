"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { eraseEverything, signOut } from "@/lib/progress/store";
import { useProgress } from "@/lib/progress/use-progress";
import { getSupabase } from "@/lib/supabase/client";

export function AccountPanel() {
  const router = useRouter();
  const resetting = useSearchParams().get("reset") === "1";
  const { ready, account, save } = useProgress();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!ready && !account) return <p className="text-faded">Opening your account…</p>;

  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const result = await getSupabase()?.auth.updateUser({ password });
    setBusy(false);
    if (result?.error) setMessage({ ok: false, text: result.error.message });
    else {
      setPassword("");
      setMessage({ ok: true, text: "Your new password is set." });
    }
  };

  const erase = async () => {
    setBusy(true);
    try {
      await eraseEverything();
      setMessage({ ok: true, text: "Your progress has been erased." });
    } catch {
      setMessage({ ok: false, text: "Nothing was erased, or only part of it. Check your connection and try again." });
    }
    setConfirming(false);
    setBusy(false);
  };

  return (
    <div className="space-y-12">
      <div aria-live="polite">
        {message && (
          <p className={`border-l-2 pl-4 ${message.ok ? "border-moss" : "border-burgundy text-burgundy"}`}>
            {message.text}
          </p>
        )}
      </div>

      {account ? (
        <>
          <section>
            <p className="text-lg">
              Signed in as <strong>{account.name || account.email}</strong>
              {account.name && <span className="text-faded"> ({account.email})</span>}
            </p>
            {save === "failed" && (
              <p className="mt-2 text-sm text-burgundy">
                Some progress has not reached your account yet. It is kept in this browser and will be
                sent when you next sign in here.
              </p>
            )}
            <button
              type="button"
              className="btn mt-4"
              onClick={() => void signOut().then(() => router.push("/"))}
            >
              Sign out
            </button>
          </section>
          <section>
            <h2>{resetting ? "Choose a new password" : "Change your password"}</h2>
            <form onSubmit={(e) => void changePassword(e)} className="mt-3 flex max-w-md flex-wrap gap-3">
              <label className="flex-1 basis-60">
                <span className="mb-1 block text-sm">New password, at least 8 characters</span>
                <input
                  className="field"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <button type="submit" className="btn self-end" disabled={busy}>
                Save password
              </button>
            </form>
          </section>
        </>
      ) : (
        <section>
          <p className="text-lg">You are using Introíbo without an account.</p>
          <Link href="/login" className="btn btn-solid mt-4">
            Sign in or create one
          </Link>
        </section>
      )}

      <section>
        <h2>Start over</h2>
        <p className="mt-2 max-w-[60ch]">
          Erase every finished lesson, card, score and streak{account ? " from your account" : " from this browser"}.
          This cannot be undone.
        </p>
        {confirming ? (
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn btn-solid" disabled={busy} onClick={() => void erase()}>
              Yes, erase my progress
            </button>
            <button type="button" className="btn" onClick={() => setConfirming(false)}>
              Keep it
            </button>
          </div>
        ) : (
          <button type="button" className="btn mt-4" onClick={() => setConfirming(true)}>
            Erase my progress
          </button>
        )}
      </section>
    </div>
  );
}
