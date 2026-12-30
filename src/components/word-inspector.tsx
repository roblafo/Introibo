import { X } from "lucide-react";
import type { WordInfo } from "@/data/lexicon";
import { syllables } from "@/lib/latin/phonetics";
import { ListenButton } from "./listen-button";
import { RichText } from "./rich-text";

export function Pronunciation({ word, className = "" }: { word: string; className?: string }) {
  return (
    <span className={className}>
      {syllables(word).map((s, i) => (
        <span key={i}>
          {i > 0 && "-"}
          {s.stressed ? <strong className="text-burgundy">{s.text.toUpperCase()}</strong> : s.text}
        </span>
      ))}
    </span>
  );
}

export function WordInspector({
  word,
  shown,
  info,
  onClose,
}: {
  word: string;
  /** The word as currently spelled on the page, with i or j. */
  shown: string;
  info: WordInfo | undefined;
  onClose?: () => void;
}) {
  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <p lang="la" className="font-latin text-4xl font-semibold leading-tight text-burgundy">
          {shown}
        </p>
        <div className="flex shrink-0 gap-1">
          <ListenButton la={word} iconOnly className="grid size-10 place-items-center rounded-full border border-hairline bg-parchment hover:border-gold" />
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid size-10 place-items-center rounded-full hover:bg-vellum"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <Pronunciation word={word} className="text-[0.95rem]" />
      {info && (
        <>
          <p className="mt-3 text-lg font-medium">{info.gloss}</p>
          <dl className="mt-3 space-y-3 border-t border-hairline pt-3 text-[0.95rem]">
            <div>
              <dt className="text-sm text-faded">Form</dt>
              <dd>{info.grammar}</dd>
              {info.job && <dd className="text-sm text-faded">{info.job}</dd>}
            </div>
            <div>
              <dt className="text-sm text-faded">Dictionary form</dt>
              <dd lang="la" className="latin">
                {info.lemma}
              </dd>
              <dd>{info.lemmaMeaning}</dd>
              {info.family && <dd className="text-sm text-faded">{info.family}</dd>}
            </div>
          </dl>
          {info.note && (
            <p className="mt-3 border-l-2 border-gold pl-3 text-sm">
              <RichText>{info.note}</RichText>
            </p>
          )}
        </>
      )}
    </div>
  );
}
