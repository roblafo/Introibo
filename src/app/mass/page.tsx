import type { Metadata } from "next";
import { ArtBanner } from "@/components/art-banner";
import { TextIndex } from "@/components/text-index";
import { MASS_PARTS } from "@/data/mass";

export const metadata: Metadata = {
  title: "The Ordinary of the Mass",
  description: "The Ordinary of the 1962 Missal in Latin and English, with every word explained.",
};

export default function MassPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-8">
      <ArtBanner id="disputa" className="h-64 sm:h-96" sizes="(min-width: 72rem) 70rem, 100vw" priority />
      <h1 className="mt-10">The Ordinary of the Mass</h1>
      <p className="mt-4 max-w-[62ch] text-lg">
        The parts that stay the same from week to week, from the 1962 Missal. Open one and choose any
        Latin word to see what it means, what form it is in and how to say it.
      </p>
      <TextIndex groups={MASS_PARTS} base="/mass" />
    </div>
  );
}
