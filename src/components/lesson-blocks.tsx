import type { Block } from "@/data/lessons";
import { ListenButton } from "./listen-button";
import { Cross } from "./ornament";
import { PracticeToggle } from "./practice-toggle";
import { RichText } from "./rich-text";
import { Pronunciation } from "./word-inspector";
import { WordByWord } from "./word-by-word";
import { WritingPractice } from "./writing-practice";
import { WORD } from "@/lib/latin/phonetics";

const iconButton =
  "grid size-10 shrink-0 place-items-center rounded-full border border-hairline text-burgundy hover:border-gold hover:bg-vellum";

function Sounds({ la }: { la: string }) {
  return (la.match(WORD) ?? []).map((w, i) => (
    <span key={i}>
      {i > 0 && " "}
      <Pronunciation word={w} />
    </span>
  ));
}

/** The part of a dictionary entry that is said aloud: "ecclésia, -æ (f.)" is ecclésia. */
const headword = (entry: string) => entry.replace(/\s*\([^)]*\)/g, "").replace(/,\s*-\S+/g, "");

export function LessonBlock({ block, id }: { block: Block; id: string }) {
  switch (block.kind) {
    case "text":
      return (
        <section className="space-y-4 text-[1.0625rem] leading-relaxed">
          {block.heading && <h2 className="pt-4">{block.heading}</h2>}
          {block.body.map((p, i) => (
            <p key={i}>
              <RichText>{p}</RichText>
            </p>
          ))}
        </section>
      );

    case "rule":
      return (
        <aside className="flex gap-4 border-y border-gold py-5 text-[1.0625rem] leading-relaxed">
          <Cross className="mt-1.5 size-4 shrink-0 text-gold" />
          <p>
            <RichText>{block.body}</RichText>
          </p>
        </aside>
      );

    case "examples":
      return (
        <section>
          {block.heading && <h2 className="mb-2 pt-4">{block.heading}</h2>}
          <ul>
            {block.items.map((ex, i) => (
              <li key={i} className="border-b border-hairline py-4">
                <div className="flex items-start gap-4">
                  <div className="min-w-0 flex-1">
                    <p lang="la" className="latin text-xl">
                      {ex.la}
                    </p>
                    <p className="text-sm text-faded">
                      <Sounds la={ex.la} />
                    </p>
                    <p className="mt-1.5">{ex.en}</p>
                    {ex.note && <p className="mt-1 text-sm text-faded">{ex.note}</p>}
                  </div>
                  <ListenButton la={ex.la} iconOnly className={iconButton} />
                </div>
                <PracticeToggle phrase={ex.la} />
              </li>
            ))}
          </ul>
        </section>
      );

    case "sounds":
      return (
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {block.items.map((s) => (
            <li key={`${s.letters} ${s.la}`} className="flex items-center gap-4 border-b border-hairline py-3">
              <div className="min-w-0 flex-1">
                <p>
                  <strong className="font-latin text-xl font-bold text-burgundy">{s.letters}</strong>
                  <span className="ml-3 text-sm">{s.say}</span>
                </p>
                <p className="mt-0.5">
                  <span lang="la" className="latin">
                    {s.la}
                  </span>
                  <span className="ml-2 text-sm text-faded">
                    <Sounds la={s.la} /> ({s.en})
                  </span>
                </p>
              </div>
              <ListenButton la={s.la} iconOnly className={iconButton} />
            </li>
          ))}
        </ul>
      );

    case "vocab":
      return (
        <section>
          {block.heading && <h2 className="mb-2 pt-4">{block.heading}</h2>}
          <ul className="grid gap-x-10 border-t border-hairline sm:grid-cols-2">
            {block.items.map((v, i) => (
              <li key={i} className="flex items-center gap-3 border-b border-hairline py-2">
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-baseline gap-x-3">
                    <span lang="la" className="latin">
                      {v.la}
                    </span>
                    <span className="text-[0.95rem]">{v.en}</span>
                  </p>
                  <p className="text-xs text-faded">
                    <Sounds la={headword(v.la)} />
                  </p>
                </div>
                <ListenButton la={headword(v.la)} iconOnly className={`${iconButton} border-transparent`} />
              </li>
            ))}
          </ul>
        </section>
      );

    case "dialogue":
      return (
        <section>
          {block.heading && <h2 className="mb-2 pt-4">{block.heading}</h2>}
          <ol className="border-l-2 border-gold pl-5">
            {block.lines.map((l, i) => (
              <li key={i} className="py-3">
                <div className="flex items-start gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-burgundy">{l.who}</p>
                    <p lang="la" className="latin text-xl">
                      {l.la}
                    </p>
                    <p className="text-sm text-faded">
                      <Sounds la={l.la} />
                    </p>
                    <p className="mt-1">{l.en}</p>
                  </div>
                  <ListenButton la={l.la} iconOnly className={iconButton} />
                </div>
                <PracticeToggle phrase={l.la} />
              </li>
            ))}
          </ol>
        </section>
      );

    case "words":
      return <WordByWord slug={block.slug} />;

    case "write":
      return (
        <section>
          {block.heading && <h2 className="pt-4">{block.heading}</h2>}
          <ul className="mt-2 border-t border-hairline">
            {block.items.map((w, i) => (
              <WritingPractice key={i} id={`${id}.${i}`} prompt={w.prompt} model={w.model} />
            ))}
          </ul>
        </section>
      );

    case "table":
      return (
        <figure>
          <figcaption className="mb-2 font-latin text-xl font-semibold">{block.caption}</figcaption>
          <div className="overflow-x-auto">
            <table className="paradigm">
              <thead>
                <tr>
                  {block.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, c) =>
                      c === 0 && !cell.includes("*") ? (
                        <th key={c} scope="row">
                          <Cell latin={block.latin && block.columns[0] === "I"}>{cell}</Cell>
                        </th>
                      ) : (
                        <td key={c}>
                          <Cell latin={block.latin && !ENGLISH_COLUMN.test(block.columns[c])}>{cell}</Cell>
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p className="mt-3 text-sm text-faded">{block.note}</p>}
        </figure>
      );
  }
}

/** Columns of an all-Latin table that are in English. */
const ENGLISH_COLUMN = /^(Meaning|Person)$/;

/** A cell with a marked ending, Dómin[us], is always Latin. */
function Cell({ latin, children }: { latin?: boolean; children: string }) {
  if (children.includes("*") || !(latin || children.includes("["))) {
    return <RichText endings>{children}</RichText>;
  }
  return (
    <span lang="la" className="latin">
      <RichText endings>{children}</RichText>
    </span>
  );
}
