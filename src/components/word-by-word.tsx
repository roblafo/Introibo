import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { lookup } from "@/data/lexicon";
import { MASS_TEXTS } from "@/data/mass";
import { PRAYERS } from "@/data/prayers";
import { plainLatin, tokenize } from "@/lib/latin/text";
import { ListenButton } from "./listen-button";
import { Pronunciation } from "./word-inspector";

export function findText(slug: string) {
  const prayer = PRAYERS.find((t) => t.slug === slug);
  if (prayer) return { text: prayer, href: `/prayers/${slug}` };
  const mass = MASS_TEXTS.find((t) => t.slug === slug);
  return mass && { text: mass, href: `/mass/${slug}` };
}

/** A whole text, line by line, with the grammar and meaning of every word. */
export function WordByWord({ slug }: { slug: string }) {
  const found = findText(slug);
  if (!found) return null;
  const { text, href } = found;
  return (
    <details className="group border-y border-hairline">
      <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span lang="la" className="latin block text-2xl font-semibold text-burgundy">
            {text.title}
          </span>
          <span className="text-sm text-faded">{text.english}, word by word</span>
        </span>
        <ChevronDown
          aria-hidden
          className="size-5 shrink-0 text-burgundy transition-transform group-open:rotate-180"
        />
      </summary>
      <ol className="space-y-8 pb-6">
        {text.lines.map((line) => (
          <li key={line.id}>
            <div className="flex items-start gap-4">
              <div className="min-w-0 flex-1">
                <p lang="la" className="latin text-xl">
                  {plainLatin(line.la)}
                </p>
                <p className="mt-1">{line.en}</p>
              </div>
              <ListenButton
                la={plainLatin(line.la)}
                iconOnly
                className="grid size-10 shrink-0 place-items-center rounded-full border border-hairline text-burgundy hover:border-gold hover:bg-vellum"
              />
            </div>
            <dl className="mt-3 border-t border-hairline text-sm">
              {tokenize(line.la).map((token, i) => {
                if (token.type !== "word") return null;
                const word = lookup(token.key);
                return (
                  <div
                    key={i}
                    className="grid gap-x-4 border-b border-hairline py-2 sm:grid-cols-[11rem_minmax(0,1fr)]"
                  >
                    <dt>
                      <span lang="la" className="latin text-lg leading-tight font-semibold">
                        {token.text}
                      </span>
                      <span className="block text-xs text-faded">
                        <Pronunciation word={token.text} />
                      </span>
                    </dt>
                    <dd>
                      <span className="font-medium">{word?.gloss}</span>
                      <span className="block text-faded">
                        {word?.grammar}, from{" "}
                        <i lang="la" className="latin not-italic">
                          {word?.lemma}
                        </i>
                      </span>
                      {word?.note && <span className="block text-faded">{word.note}</span>}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </li>
        ))}
      </ol>
      <p className="pb-5">
        <Link href={href} className="font-medium text-burgundy underline underline-offset-4">
          Read and practise it aloud
        </Link>
      </p>
    </details>
  );
}
