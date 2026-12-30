"use client";

import { Mic } from "lucide-react";
import { useState } from "react";
import { SpeakCheck } from "./speak-check";

export function PracticeToggle({ phrase }: { phrase: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="-ml-2 mt-1 flex min-h-9 items-center gap-1.5 rounded px-2 text-sm text-faded hover:bg-vellum hover:text-burgundy"
      >
        <Mic className="size-4" aria-hidden="true" />
        {open ? "Close practice" : "Speak and check"}
      </button>
      {open && (
        <div className="mt-2">
          <SpeakCheck phrase={phrase} />
        </div>
      )}
    </>
  );
}
