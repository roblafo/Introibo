"use client";

import { useState, useSyncExternalStore } from "react";
import { respellPhrase } from "@/lib/latin/phonetics";
import { ListenButton } from "./listen-button";

const listeners = new Set<() => void>();

/** Drafts stay in this browser. They are never sent anywhere. */
function useDraft(key: string): [string, (value: string) => void] {
  const [memory, setMemory] = useState("");
  const stored = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    () => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null,
  );
  const save = (value: string) => {
    setMemory(value);
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage is blocked. The draft lasts until the page closes.
    }
    for (const l of listeners) l();
  };
  return [stored ?? memory, save];
}

export function WritingPractice({ id, prompt, model }: { id: string; prompt: string; model: string }) {
  const [draft, setDraft] = useDraft(`introibo.draft.${id}`);
  const [shown, setShown] = useState(false);
  return (
    <li className="border-b border-hairline py-5">
      <label className="block">
        <span className="font-medium">{prompt}</span>
        <textarea
          lang="la"
          rows={3}
          value={draft}
          spellCheck={false}
          autoCapitalize="off"
          placeholder="Write in Latin"
          onChange={(e) => setDraft(e.target.value)}
          className="field latin mt-3 block py-2 text-xl"
        />
      </label>
      <button type="button" className="btn btn-small mt-3" aria-expanded={shown} onClick={() => setShown(!shown)}>
        {shown ? "Hide the model answer" : "Compare with a model answer"}
      </button>
      {shown && (
        <div className="mt-3 border-l-2 border-gold bg-vellum px-4 py-3">
          <p lang="la" className="latin text-xl">
            {model}
          </p>
          <p className="mt-1 text-sm text-faded">{respellPhrase(model)}</p>
          <div className="mt-2">
            <ListenButton la={model} className="btn btn-small bg-parchment" />
          </div>
          <p className="mt-2 text-sm text-faded">One good answer among many. Yours may be right and look different.</p>
        </div>
      )}
    </li>
  );
}
