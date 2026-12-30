"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { safePath } from "@/lib/safe-path";
import { getSupabase } from "@/lib/supabase/client";
import { googleSignIn } from "@/lib/supabase/config";

type Mode = "signin" | "create" | "forgot";

const TITLES: Record<Mode, string> = {
  signin: "Sign in",
  create: "Create account",
  forgot: "Reset your password",
};

/** Supabase's error codes, in words that say what to do next. */
function explain(error: { code?: string; message: string }): string {
  switch (error.code) {
    case "invalid_credentials":
      return "That email and password do not match. Check both, or reset your password.";
    case "email_not_confirmed":
      return "Your email address is not confirmed yet. Open the link we sent you, then sign in.";
    case "user_already_exists":
    case "email_exists":
      return "There is already an account with this email. Sign in instead.";
    case "weak_password":
      return `That password is too weak. ${error.message}`;
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Too many attempts for now. Wait a few minutes, then try again.";
    case "signup_disabled":
      return "New accounts are turned off on this site.";
    default:
      return error.message || "Something went wrong. Check your connection and try again.";
  }
}

export function AuthForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safePath(params.get("next"));
  const [mode, setMode] = useState<Mode>(params.get("mode") === "create" ? "create" : "signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(
    params.get("problem") === "link"
      ? "That sign-in link did not work. It may have expired, or been opened in a different browser. Try again here."
      : "",
  );
  const [sent, setSent] = useState("");

  const supabase = getSupabase();
  if (!supabase) {
    return (
      <div className="mt-6">
        <p>
          Accounts are not set up on this copy of Introíbo yet. Everything still works, and your
          progress is kept in this browser.
        </p>
        <p className="mt-3 text-sm text-faded">
          If this is your site, add the Supabase settings from .env.example and restart it.
        </p>
        <Link href="/dashboard" className="btn btn-solid mt-6">
          Go on without an account
        </Link>
      </div>
    );
  }

  const change = (to: Mode) => {
    setMode(to);
    setError("");
    setSent("");
  };
  const returnTo = (path: string) =>
    `${window.location.origin}/auth/callback?next=${encodeURIComponent(path)}`;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (mode === "signin") {
        const { error: failed } = await supabase.auth.signInWithPassword({ email, password });
        if (failed) setError(explain(failed));
        else router.replace(next);
      } else if (mode === "create") {
        const { data, error: failed } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: returnTo(next), data: { full_name: name.trim() } },
        });
        if (failed) setError(explain(failed));
        else if (data.session) router.replace(next);
        else setSent(`Almost done. Open the link we sent to ${email} to confirm your account.`);
      } else {
        const { error: failed } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: returnTo("/account?reset=1"),
        });
        if (failed) setError(explain(failed));
        else setSent(`If ${email} has an account, a link to set a new password is on its way.`);
      }
    } catch {
      setError("The sign-in service could not be reached. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError("");
    const { error: failed } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: returnTo(next) },
    });
    if (failed) setError(explain(failed));
  };

  return (
    <div>
      <h1>{TITLES[mode]}</h1>
      <div aria-live="polite">
        {error && <p className="mt-5 border-l-2 border-burgundy pl-4 text-burgundy">{error}</p>}
        {sent && <p className="mt-5 border-l-2 border-moss pl-4">{sent}</p>}
      </div>

      {mode !== "forgot" && googleSignIn && (
        <>
          <button type="button" className="btn mt-6 w-full" onClick={() => void google()}>
            <svg viewBox="0 0 18 18" className="size-4.5" aria-hidden="true">
              <path fill="#4285F4" d="M17.6 9.2c0-.6 0-1.2-.2-1.7H9v3.4h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.6z" />
              <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.9.9-3.1.9-2.3 0-4.3-1.6-5-3.7H1v2.3A9 9 0 0 0 9 18z" />
              <path fill="#FBBC05" d="M4 10.7a5.4 5.4 0 0 1 0-3.4V5H1a9 9 0 0 0 0 8z" />
              <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.4 3.4 1.3L15 2.3A9 9 0 0 0 1 5l3 2.3c.7-2.1 2.7-3.7 5-3.7z" />
            </svg>
            Continue with Google
          </button>
          <p className="my-5 flex items-center gap-4 text-sm text-faded">
            <span className="h-px flex-1 bg-hairline" /> or use your email <span className="h-px flex-1 bg-hairline" />
          </p>
        </>
      )}

      <form onSubmit={(e) => void submit(e)} className="mt-6 space-y-4">
        {mode === "create" && (
          <label className="block">
            <span className="mb-1 block text-sm">Your name, if you like</span>
            <input className="field" value={name} maxLength={80} autoComplete="name" onChange={(e) => setName(e.target.value)} />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block text-sm">Email</span>
          <input
            className="field"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        {mode !== "forgot" && (
          <label className="block">
            <span className="mb-1 block text-sm">
              Password{mode === "create" && ", at least 8 characters"}
            </span>
            <input
              className="field"
              type="password"
              required
              minLength={mode === "create" ? 8 : undefined}
              autoComplete={mode === "create" ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        )}
        <button type="submit" className="btn btn-solid w-full" disabled={busy}>
          {busy ? "One moment…" : mode === "forgot" ? "Send the link" : TITLES[mode]}
        </button>
      </form>

      <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm">
        {mode === "signin" ? (
          <>
            <button type="button" className="link" onClick={() => change("create")}>
              Create an account
            </button>
            <button type="button" className="link" onClick={() => change("forgot")}>
              Forgot your password?
            </button>
          </>
        ) : (
          <button type="button" className="link" onClick={() => change("signin")}>
            Back to sign in
          </button>
        )}
      </div>
    </div>
  );
}
