import type { Metadata } from "next";
import { ArtBanner } from "@/components/art-banner";
import { TextIndex } from "@/components/text-index";
import { PRAYER_GROUPS } from "@/data/prayers";

export const metadata: Metadata = {
  title: "Common prayers",
  description: "The common Catholic prayers in Latin and English, with audio and every word explained.",
};

export default function PrayersPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-8">
      <ArtBanner id="annunciation" className="h-64 sm:h-96" sizes="(min-width: 72rem) 70rem, 100vw" priority />
      <h1 className="mt-10">Common prayers</h1>
      <p className="mt-4 max-w-[62ch] text-lg">
        Learn to pray these by heart, and to know what each word is doing as you say it.
      </p>
      <TextIndex groups={PRAYER_GROUPS} base="/prayers" />
    </div>
  );
}
