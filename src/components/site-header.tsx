"use client";

import { BookOpen, Church, GraduationCap, HandHeart, Layers, MessagesSquare, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { dismissMerged, retryLoad, retrySave, startProgress } from "@/lib/progress/store";
import { useProgress } from "@/lib/progress/use-progress";
import { stopSpeaking } from "@/lib/speech";
import { Cross } from "./ornament";

const SECTIONS = [
  { href: "/dashboard", label: "Today", icon: GraduationCap },
  { href: "/learn", label: "Lessons", icon: BookOpen },
  { href: "/mass", label: "Mass", icon: Church },
  { href: "/prayers", label: "Prayers", icon: HandHeart },
  { href: "/flashcards", label: "Cards", icon: Layers },
  { href: "/trainer", label: "Responses", icon: MessagesSquare },
];

export function SiteHeader() {
  const path = usePathname();
  const { ready, account, save, loadFailed, merged } = useProgress();

  useEffect(startProgress, []);
  // Do not go on reading the last page's prayer on the next page.
  useEffect(() => stopSpeaking, [path]);

  const isOpen = (href: string) => path === href || path.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-burgundy focus:px-4 focus:py-2 focus:text-parchment"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-30 border-b border-gold bg-parchment">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
          <Link href="/" className="flex items-center gap-2.5 font-latin text-2xl font-semibold text-burgundy">
            <Cross className="size-4 text-gold" />
            Introíbo
          </Link>
          <nav aria-label="Main" className="hidden h-full md:block">
            <ul className="flex h-full items-stretch gap-1">
              {SECTIONS.map(({ href, label }) => {
                const open = isOpen(href);
                return (
                  <li key={href} className="group relative">
                    <Link
                      href={href}
                      aria-current={open ? "page" : undefined}
                      className={`flex h-full items-center px-3 text-[0.95rem] ${
                        open ? "font-semibold text-burgundy" : "hover:text-burgundy"
                      }`}
                    >
                      {label}
                    </Link>
                    <span
                      aria-hidden="true"
                      className={`ribbon ${open ? "h-7" : "group-hover:h-3"}`}
                    />
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link
            href={account ? "/account" : "/login"}
            className={`flex min-h-10 items-center gap-2 text-[0.95rem] hover:text-burgundy ${ready || account ? "" : "invisible"}`}
          >
            <UserRound className="size-4" aria-hidden="true" />
            {account ? "Account" : "Sign in"}
          </Link>
        </div>
      </header>

      <div aria-live="polite">
        {(save === "failed" || loadFailed || merged) && (
          <div className="border-b border-hairline bg-vellum">
            <p className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-5 py-2.5 text-sm">
              {loadFailed
                ? "Your progress could not be loaded. Check your connection."
                : save === "failed"
                  ? "Your latest progress is safe in this browser but has not reached your account yet."
                  : "The progress you made as a guest is now in your account."}
              <button
                type="button"
                className="link"
                onClick={loadFailed ? () => void retryLoad() : save === "failed" ? retrySave : dismissMerged}
              >
                {merged && save !== "failed" && !loadFailed ? "Close" : "Try again"}
              </button>
            </p>
          </div>
        )}
      </div>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-gold bg-parchment pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="grid grid-cols-6">
          {SECTIONS.map(({ href, label, icon: Icon }) => {
            const open = isOpen(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={open ? "page" : undefined}
                  className={`flex h-15 flex-col items-center justify-center gap-1 border-t-2 text-[0.68rem] ${
                    open ? "border-burgundy font-semibold text-burgundy" : "border-transparent text-faded"
                  }`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
