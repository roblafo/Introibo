import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountPanel } from "@/components/account-panel";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-10">
      <h1 className="mb-8">Account</h1>
      <Suspense>
        <AccountPanel />
      </Suspense>
    </div>
  );
}
