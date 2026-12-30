import Link from "next/link";
import type { LatinText } from "@/data/types";
import { ArtBanner } from "./art-banner";
import { Versal } from "./ornament";
import { TextReader } from "./text-reader";

/** One prayer or one part of the Mass: title, picture, reader and neighbours. */
export function TextPage({
  text,
  all,
  base,
  indexLabel,
  marks,
}: {
  text: LatinText;
  all: LatinText[];
  base: "/mass" | "/prayers";
  indexLabel: string;
  marks: "mass" | "prayer";
}) {
  const at = all.indexOf(text);
  const previous = all[at - 1];
  const next = all[at + 1];
  const letter = text.title.normalize("NFD")[0];

  return (
    <article className="mx-auto max-w-6xl px-5 pt-8">
      <div className="grid gap-8 md:grid-cols-[1fr_20rem] md:items-end">
        <div>
          <p className="text-sm">
            <Link href={base} className="link">
              {indexLabel}
            </Link>
          </p>
          <div className="mt-4 flex items-center gap-5">
            <Versal letter={letter} className="size-20 shrink-0 sm:size-24" />
            <div>
              <h1 lang="la">{text.title}</h1>
              <p className="mt-1 text-lg text-faded">{text.english}</p>
            </div>
          </div>
          <p className="mt-5 max-w-[62ch]">{text.intro}</p>
        </div>
        <ArtBanner id={text.art} className="h-56 md:h-72" sizes="(min-width: 48rem) 20rem, 100vw" priority />
      </div>

      <div className="mt-10">
        <TextReader lines={text.lines} marks={marks} />
      </div>

      <nav aria-label="More texts" className="mt-10 flex flex-wrap justify-between gap-4">
        {previous ? (
          <Link href={`${base}/${previous.slug}`} className="link">
            Before: {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`${base}/${next.slug}`} className="link">
            Next: {next.title}
          </Link>
        )}
      </nav>
    </article>
  );
}
