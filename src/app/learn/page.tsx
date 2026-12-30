import type { Metadata } from "next";
import { ArtBanner } from "@/components/art-banner";
import { CourseIndex } from "@/components/course-index";
import { LESSONS, UNITS } from "@/data/lessons";

export const metadata: Metadata = {
  title: "Lessons",
  description: "A full course in Church Latin: pronunciation, grammar, the Mass, prayers, conversation and reading.",
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10">
      <div className="grid items-end gap-8 md:grid-cols-[1fr_22rem]">
        <div>
          <h1>The course</h1>
          <p className="mt-4 max-w-[60ch] text-lg">
            {LESSONS.length} lessons in {UNITS.length} modules, from the first vowel to St Augustine unadapted.
            Take them in order, or go straight to what you need. Each one ends with a short practice.
          </p>
        </div>
        <ArtBanner id="jerome" className="h-52" sizes="22rem" priority />
      </div>
      <CourseIndex
        units={UNITS.map((u) => ({
          title: u.title,
          latin: u.latin,
          summary: u.summary,
          lessons: u.lessons.map(({ slug, title, minutes }) => ({ slug, title, minutes })),
        }))}
      />
    </div>
  );
}
