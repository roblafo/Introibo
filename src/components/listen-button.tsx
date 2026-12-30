"use client";

import { Square, Volume2 } from "lucide-react";
import { useId } from "react";
import { speak, stopSpeaking, useSpeech } from "@/lib/speech";

export function ListenButton({
  la,
  label = "Listen",
  iconOnly = false,
  className = "btn btn-small",
}: {
  la: string;
  label?: string;
  iconOnly?: boolean;
  className?: string;
}) {
  const id = useId();
  const { speaking, status } = useSpeech();
  if (status === "none") return null;
  const playing = speaking === id;
  const Icon = playing ? Square : Volume2;
  const text = playing ? "Stop" : label;
  return (
    <button
      type="button"
      className={className}
      aria-label={iconOnly ? `${text}: ${la}` : undefined}
      onClick={() => (playing ? stopSpeaking() : void speak([{ id, la }]))}
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {!iconOnly && text}
    </button>
  );
}

/** Says plainly when the device has no Italian voice, and what to do about it. */
export function VoiceNotice() {
  const { status, voiceName } = useSpeech();
  if (status === "loading" || status === "italian") return null;
  return (
    <p className="border-l-2 border-gold bg-vellum px-4 py-3 text-sm">
      {status === "none" ? (
        <>
          This browser cannot read text aloud, so the Listen buttons are hidden. The written
          pronunciation is still here to guide you.
        </>
      ) : (
        <>
          Your device has no Italian voice, which is the closest match for Church Latin. Listen will
          use {voiceName ? <>“{voiceName}”</> : "another voice"} and may mispronounce words, so trust
          the written pronunciation. You can add an Italian voice in your device&apos;s language or
          text-to-speech settings.
        </>
      )}
    </p>
  );
}
