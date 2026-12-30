import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ArtBanner } from "@/components/art-banner";
import { HomeSpecimen } from "@/components/home-specimen";
import { FLASHCARDS } from "@/data/flashcards";
import { LESSONS } from "@/data/lessons";
import { PRAYERS } from "@/data/prayers";

const INSIDE = [
  { href: "/learn", title: "The course", about: `${LESSONS.length} lessons in twelve modules, from the sound of a vowel to St Augustine` },
  { href: "/mass", title: "The Ordinary of the Mass", about: "Latin and English side by side, every word explained" },
  { href: "/prayers", title: "Common prayers", about: `${PRAYERS.length} prayers to learn by heart, with audio` },
  { href: "/flashcards", title: "Flashcards", about: `${FLASHCARDS.length} words, brought back before you forget them` },
  { href: "/trainer", title: "The response trainer", about: "Answer the priest, and name the grammar" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5">
      <section className="grid gap-x-14 gap-y-10 pt-10 lg:grid-cols-[1fr_25rem] lg:pt-14">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <h1 className="max-w-[16ch]">Understand the Latin you hear at Mass</h1>
            <p className="mt-4 max-w-[58ch] text-lg">
              Introíbo teaches the grammar and vocabulary of Church Latin from the Traditional Latin
              Mass itself. These are its first words. Choose one.
            </p>
          </div>
          <HomeSpecimen />
          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard" className="btn btn-solid">
              Start learning
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/mass/prayers-at-the-foot-of-the-altar" className="btn">
              Read on from here
            </Link>
          </div>
        </div>
        <ArtBanner id="christmasMass" className="h-96 lg:h-[34.7rem]" sizes="(min-width: 64rem) 25rem, 100vw" priority />
      </section>

      <section className="mt-24">
        <h2>What is inside</h2>
        <ul className="mt-5 border-t border-gold">
          {INSIDE.map(({ href, title, about }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex flex-wrap items-baseline gap-x-4 border-b border-hairline py-4 hover:text-burgundy"
              >
                <span className="font-latin text-2xl font-semibold">{title}</span>
                <span className="leader hidden self-center md:block" aria-hidden="true" />
                <span className="basis-full text-faded md:basis-auto">{about}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 grid gap-x-14 gap-y-6 md:grid-cols-[17rem_1fr]">
        <h2>Said as Rome says it</h2>
        <div className="max-w-[62ch] space-y-4">
          <p>
            Only the Roman, or ecclesiastical, pronunciation is taught here. <em lang="la" className="latin not-italic">Cælum</em> is
            CHEH-loom and <em lang="la" className="latin not-italic">excélsis</em> is ek-SHEL-sees, as you hear them at the altar.
          </p>
          <p>
            Say any line aloud and Speak and check will tell you which words came through. You can use
            everything without an account. Make one when you want your progress on more than one device.
          </p>
        </div>
      </section>
    </div>
  );
}
