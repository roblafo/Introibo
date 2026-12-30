import type { Metadata } from "next";
import { Suspense } from "react";
import { ArtBanner } from "@/components/art-banner";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-12 px-5 pt-12 md:grid-cols-[24rem_1fr]">
      <Suspense>
        <AuthForm />
      </Suspense>
      <div className="hidden md:block">
        <ArtBanner id="matthew" className="h-[34rem]" sizes="36rem" />
      </div>
    </div>
  );
}
