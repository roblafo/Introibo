import type { Metadata } from "next";
import { FlashcardDeck } from "@/components/flashcard-deck";
import { FLASHCARDS } from "@/data/flashcards";

export const metadata: Metadata = {
  title: "Flashcards",
  description: "The words of the Mass, brought back for review just before you would forget them.",
};

export default function FlashcardsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10">
      <h1>Flashcards</h1>
      <p className="mt-4 max-w-[62ch] text-lg">
        {FLASHCARDS.length} words that carry most of the Mass. Say how well you knew each one, and it
        comes back when you are about to forget it.
      </p>
      <FlashcardDeck />
    </div>
  );
}
