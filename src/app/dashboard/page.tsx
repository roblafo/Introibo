import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard";
import { UNITS } from "@/data/lessons";

export const metadata: Metadata = { title: "Today" };

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10">
      <h1 className="sr-only">Your progress</h1>
      <Dashboard
        units={UNITS.map((u) => ({
          title: u.title,
          lessons: u.lessons.map(({ slug, title, goal, minutes, art }) => ({ slug, title, goal, minutes, art })),
        }))}
      />
    </div>
  );
}
