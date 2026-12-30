import { Fragment, type ReactNode } from "react";
import { respellPhrase } from "@/lib/latin/phonetics";

/**
 * Renders the marks lesson prose may use: *Latin*, **bold**, and _English_ for
 * a word or phrase quoted as such. They can nest, as in *qui **tollis***. In table cells, [us] picks out an ending.
 */
export function RichText({ children, endings = false }: { children: string; endings?: boolean }) {
  const parts: ReactNode[] = [];
  let latin = false;
  let bold = false;
  let quoted = false;
  const pieces = children.split(/(\*\*|\*|_)/).filter(Boolean);
  pieces.forEach((piece, i) => {
    if (piece === "**") {
      bold = !bold;
      return;
    }
    if (piece === "*") {
      latin = !latin;
      return;
    }
    if (piece === "_") {
      quoted = !quoted;
      return;
    }
    let node: ReactNode = endings ? <Endings>{piece}</Endings> : piece;
    if (bold) node = <strong className="font-bold">{node}</strong>;
    if (quoted) node = <em>{node}</em>;
    if (latin) {
      node = (
        // Hovering shows how to say it. Endings such as -órum are not whole words.
        <span lang="la" className="latin" title={piece.includes("-") ? undefined : respellPhrase(piece)}>
          {node}
        </span>
      );
    }
    parts.push(<Fragment key={i}>{node}</Fragment>);
  });
  return <>{parts}</>;
}

function Endings({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") ? (
          <span key={i} className="font-bold text-burgundy">
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
