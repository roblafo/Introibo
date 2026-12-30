import type { Metadata } from "next";
import { ArtBanner } from "@/components/art-banner";
import { ResponseTrainer } from "@/components/response-trainer";

export const metadata: Metadata = {
  title: "Response trainer",
  description: "Practise the server's responses and the grammar behind them, ten questions at a time.",
};

export default function TrainerPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <h1>Response trainer</h1>
          <p className="mt-4 max-w-[62ch] text-lg">
            Answer the priest as the server does, until the words come without looking down.
          </p>
          <ResponseTrainer />
        </div>
        <div className="hidden lg:block">
          <ArtBanner id="sevenSacraments" className="h-[32rem]" sizes="38rem" />
        </div>
      </div>
    </div>
  );
}
