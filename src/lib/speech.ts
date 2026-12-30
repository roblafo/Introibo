"use client";
/** Listening and speaking through the browser's Web Speech API. */

import { useEffect, useState, useSyncExternalStore } from "react";
import { toItalianSpeech } from "@/lib/latin/phonetics";

// ── Speaking ────────────────────────────────────────────────────────────────

export type VoiceStatus = "loading" | "italian" | "other" | "none";

interface SpeechState {
  status: VoiceStatus;
  voiceName: string;
  /** Id of the line being read, so its button can turn into a stop button. */
  speaking: string | null;
}

let state: SpeechState = { status: "loading", voiceName: "", speaking: null };
const serverState = state;
let voice: SpeechSynthesisVoice | null = null;
let run = 0;
const listeners = new Set<() => void>();

function set(patch: Partial<SpeechState>) {
  state = { ...state, ...patch };
  for (const l of listeners) l();
}

/** Italian first. Spanish shares its five vowels and is the next best thing. */
function pickVoice(voices: SpeechSynthesisVoice[]) {
  const by = (prefix: string) =>
    voices.filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(prefix));
  const italian = [...by("it-it"), ...by("it")];
  const natural = italian.find((v) => /natural|premium|enhanced|google/i.test(v.name));
  return natural ?? italian[0] ?? by("es")[0] ?? voices.find((v) => v.default) ?? voices[0] ?? null;
}

function refreshVoices(final: boolean) {
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) {
    if (final) set({ status: "none" });
    return;
  }
  voice = pickVoice(voices);
  set({
    status: voice?.lang.toLowerCase().startsWith("it") ? "italian" : "other",
    voiceName: voice?.name ?? "",
  });
}

let voicesRequested = false;
function requestVoices() {
  if (voicesRequested) return;
  voicesRequested = true;
  if (!("speechSynthesis" in window)) {
    set({ status: "none" });
    return;
  }
  // Voices often arrive a moment after the page does.
  window.speechSynthesis.addEventListener?.("voiceschanged", () => refreshVoices(true));
  refreshVoices(false);
  setTimeout(() => {
    if (state.status === "loading") refreshVoices(true);
  }, 2500);
}

export function stopSpeaking() {
  run += 1;
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  if (state.speaking) set({ speaking: null });
}

function sayOne(latin: string, rate: number): Promise<void> {
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(toItalianSpeech(latin));
    u.lang = voice?.lang ?? "it-IT";
    if (voice) u.voice = voice;
    u.rate = rate;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

/** Read lines one after another. Starting again, or stopping, ends the last run. */
export async function speak(lines: { id: string; la: string }[], rate = 0.8): Promise<void> {
  stopSpeaking();
  const mine = run;
  for (const line of lines) {
    if (mine !== run) return;
    set({ speaking: line.id });
    await sayOne(line.la, rate);
  }
  if (mine === run) set({ speaking: null });
}

export function useSpeech(): SpeechState {
  useEffect(requestVoices, []);
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    () => state,
    () => serverState,
  );
}

// ── Listening ───────────────────────────────────────────────────────────────

interface RecognitionResultEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}
interface Recognition {
  lang: string;
  maxAlternatives: number;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: RecognitionResultEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionConstructor = new () => Recognition;

function recognitionConstructor(): RecognitionConstructor | undefined {
  const w = window as unknown as Record<string, RecognitionConstructor | undefined>;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

const never = () => () => {};
/** Undefined while the server's markup is showing, then true or false. */
export const useCanListen = (): boolean | undefined =>
  useSyncExternalStore(never, () => !!recognitionConstructor(), () => undefined);

const PROBLEMS: Record<string, string> = {
  "not-allowed": "The microphone is blocked. Allow it for this site in your browser's address bar, then try again.",
  "service-not-allowed": "This browser does not allow speech recognition here. Try Chrome, or Safari with Dictation turned on.",
  "audio-capture": "No microphone was found. Connect one, then try again.",
  "no-speech": "Nothing was heard. Press Speak, wait for the red dot, then say the phrase.",
  network: "Speech recognition needs an internet connection, and it could not be reached. Some browsers show the button but do not provide the service. Chrome does.",
  "language-not-supported": "This browser cannot listen in Italian, which the check relies on. Try Chrome.",
};

export type ListenState =
  | { phase: "idle" }
  | { phase: "listening" }
  | { phase: "problem"; message: string };

export function useListener(onHeard: (alternatives: string[]) => void) {
  const [listen, setListen] = useState<ListenState>({ phase: "idle" });
  const [active, setActive] = useState<Recognition | null>(null);

  // Let go of the microphone if the learner leaves the page.
  useEffect(() => () => active?.abort(), [active]);

  const start = () => {
    const Constructor = recognitionConstructor();
    if (!Constructor) return;
    stopSpeaking();
    const r = new Constructor();
    r.lang = "it-IT";
    r.maxAlternatives = 5;
    r.interimResults = false;
    r.continuous = false;
    let settled = false;
    r.onresult = (e) => {
      settled = true;
      const alternatives = Array.from(e.results[0], (a) => a.transcript).filter(Boolean);
      setListen({ phase: "idle" });
      onHeard(alternatives);
    };
    r.onerror = (e) => {
      settled = true;
      if (e.error === "aborted") setListen({ phase: "idle" });
      else {
        setListen({
          phase: "problem",
          message: PROBLEMS[e.error] ?? "Listening stopped unexpectedly. Try again.",
        });
      }
    };
    r.onend = () => {
      if (!settled) setListen({ phase: "problem", message: PROBLEMS["no-speech"] });
      setActive(null);
    };
    try {
      r.start();
      setActive(r);
      setListen({ phase: "listening" });
    } catch {
      setListen({ phase: "problem", message: "The microphone is busy. Wait a moment, then try again." });
    }
  };

  return { listen, start, stop: () => active?.stop() };
}
