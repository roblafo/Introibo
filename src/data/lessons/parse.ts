/**
 * Lessons are written as plain text and turned into typed blocks here.
 *
 *   # slug | Title | minutes | artwork id
 *   Goal: what the learner will be able to do.
 *
 *   A paragraph. *Latin*, **key terms** and _quoted English_ may be marked.
 *   ## A heading
 *   ! A rule worth remembering.
 *   > Latin = English // an optional note          (examples, with audio)
 *   - Latin = English                              (vocabulary)
 *   @Speaker: Latin = English                      (conversation)
 *   ~ letters | how to say it | Latin | English    (sounds)
 *   & slug                                         (a text from the reader, word by word)
 *   % A writing prompt => A model answer
 *   |= Table caption      or |=L when every cell is Latin
 *   | Head | Head |
 *   | cell | Dómin[us] |  (square brackets pick out an ending)
 *   |: A note under the table
 *
 *   ===                                            (exercises follow)
 *   ? Question :: Latin line, if any
 *   + the right option
 *   - a wrong option                               (options keep their order)
 *   = Why
 *   ?tap Question :: Latin line      then + for each word that counts as right
 *   ?type Question :: Latin with ___ then + for each accepted answer, ~ for a hint
 */
import { ARTWORK, type ArtId } from "../artwork";
import type { Block, Exercise, Lesson, Unit } from "./types";

class SourceError extends Error {
  constructor(message: string, line: string) {
    super(`Lesson source: ${message}\n  ${line}`);
  }
}

/** Split "Latin = English" at the first " = ". */
function pair(line: string): [string, string] {
  const at = line.indexOf(" = ");
  if (at < 0) throw new SourceError('expected "Latin = English"', line);
  return [line.slice(0, at).trim(), line.slice(at + 3).trim()];
}

const cells = (line: string) =>
  line
    .replace(/^\|/, "")
    .replace(/\|\s*$/, "")
    .split("|")
    .map((c) => c.trim());

function parseBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let heading: string | undefined;
  /** True when the last line was blank, which ends a list or table. */
  let broken = true;

  const takeHeading = () => {
    const h = heading;
    heading = undefined;
    return h;
  };
  /** Continue the last block if it is of this kind and nothing has come between. */
  function open<K extends Block["kind"]>(kind: K, make: () => Extract<Block, { kind: K }>) {
    const last = blocks[blocks.length - 1];
    if (!broken && !heading && last?.kind === kind) return last as Extract<Block, { kind: K }>;
    const block = make();
    blocks.push(block);
    return block;
  }

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      broken = true;
      continue;
    }
    if (line.startsWith("## ")) {
      heading = line.slice(3);
    } else if (line.startsWith("! ")) {
      if (heading) blocks.push({ kind: "text", heading: takeHeading(), body: [] });
      blocks.push({ kind: "rule", body: line.slice(2) });
    } else if (line.startsWith("> ")) {
      const [main, note] = line.slice(2).split(" // ");
      const [la, en] = pair(main);
      const block = open("examples", () => ({ kind: "examples", heading: takeHeading(), items: [] }));
      block.items.push(note ? { la, en, note } : { la, en });
    } else if (line.startsWith("- ")) {
      const [la, en] = pair(line.slice(2));
      open("vocab", () => ({ kind: "vocab", heading: takeHeading(), items: [] })).items.push({ la, en });
    } else if (line.startsWith("@")) {
      const colon = line.indexOf(":");
      const [la, en] = pair(line.slice(colon + 1));
      open("dialogue", () => ({ kind: "dialogue", heading: takeHeading(), lines: [] })).lines.push({
        who: line.slice(1, colon),
        la,
        en,
      });
    } else if (line.startsWith("~ ")) {
      const [letters, say, la, en] = line.slice(2).split("|").map((c) => c.trim());
      if (!en) throw new SourceError("a sound needs four parts", line);
      if (heading) blocks.push({ kind: "text", heading: takeHeading(), body: [] });
      open("sounds", () => ({ kind: "sounds", items: [] })).items.push({ letters, say, la, en });
    } else if (line.startsWith("& ")) {
      if (heading) blocks.push({ kind: "text", heading: takeHeading(), body: [] });
      blocks.push({ kind: "words", slug: line.slice(2).trim() });
    } else if (line.startsWith("% ")) {
      const [prompt, model] = line.slice(2).split(" => ");
      if (!model) throw new SourceError("a writing prompt needs a model answer", line);
      open("write", () => ({ kind: "write", heading: takeHeading(), items: [] })).items.push({
        prompt,
        model,
      });
    } else if (line.startsWith("|=")) {
      if (heading) blocks.push({ kind: "text", heading: takeHeading(), body: [] });
      const latin = line.startsWith("|=L ");
      blocks.push({
        kind: "table",
        caption: line.slice(latin ? 4 : 3).trim(),
        columns: [],
        rows: [],
        ...(latin && { latin: true as const }),
      });
    } else if (line.startsWith("|")) {
      const table = blocks[blocks.length - 1];
      if (table?.kind !== "table") throw new SourceError("a table row needs a caption first", line);
      if (line.startsWith("|:")) table.note = line.slice(2).trim();
      else if (table.columns.length === 0) table.columns = cells(line);
      else {
        const row = cells(line);
        if (row.length !== table.columns.length) throw new SourceError("wrong number of cells", line);
        table.rows.push(row);
      }
    } else {
      const last = blocks[blocks.length - 1];
      if (!heading && last?.kind === "text") last.body.push(line);
      else blocks.push({ kind: "text", heading: takeHeading(), body: [line] });
    }
    broken = false;
  }
  return blocks;
}

function parseExercises(lines: string[]): Exercise[] {
  const out: Exercise[] = [];
  let i = 0;
  const text = lines.map((l) => l.trim()).filter(Boolean);
  while (i < text.length) {
    const first = text[i];
    const start = /^\?(tap|type)?\s+(.*)$/.exec(first);
    if (!start) throw new SourceError("expected a question", first);
    const [q, la] = start[2].split(" :: ").map((s) => s.trim());
    const right: string[] = [];
    const options: string[] = [];
    let hint: string | undefined;
    let why = "";
    for (i += 1; i < text.length && !text[i].startsWith("?"); i += 1) {
      const mark = text[i][0];
      const rest = text[i].slice(2).trim();
      if (mark === "+") {
        right.push(rest);
        options.push(rest);
      } else if (mark === "-") options.push(rest);
      else if (mark === "~") hint = rest;
      else if (mark === "=") why = rest;
      else throw new SourceError("not part of an exercise", text[i]);
    }
    if (!why || right.length === 0) throw new SourceError("an exercise needs an answer and a reason", first);
    if (start[1] === "tap") out.push({ kind: "tap", q, la, answer: right, why });
    else if (start[1] === "type") out.push({ kind: "type", q, la, accept: right, hint, why });
    else {
      if (right.length !== 1 || options.length < 2) throw new SourceError("a choice needs one right option", first);
      out.push({ kind: "choice", q, ...(la && { la }), options, answer: options.indexOf(right[0]), why });
    }
  }
  return out;
}

function parseLesson(source: string): Lesson {
  const lines = source.split("\n");
  const [slug, title, minutes, art] = lines[0].split("|").map((s) => s.trim());
  if (!(art in ARTWORK)) throw new SourceError("unknown artwork", lines[0]);
  const goalAt = lines.findIndex((l) => l.trim().startsWith("Goal:"));
  if (goalAt < 0) throw new SourceError("missing goal", lines[0]);
  const divider = lines.findIndex((l) => l.trim() === "===");
  if (divider < 0) throw new SourceError("missing exercises", lines[0]);
  return {
    slug,
    title,
    minutes: Number(minutes),
    art: art as ArtId,
    goal: lines[goalAt].trim().slice(5).trim(),
    blocks: parseBlocks(lines.slice(goalAt + 1, divider)),
    exercises: parseExercises(lines.slice(divider + 1)),
  };
}

/** One module of the course, from its title and its lessons' source text. */
export function defineModule(about: Omit<Unit, "lessons">, source: string): Unit {
  const lessons = source
    .split(/^# /m)
    .slice(1)
    .map(parseLesson);
  return { ...about, lessons };
}
