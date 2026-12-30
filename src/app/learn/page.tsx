import type { Metadata } from "next";
import { ArtBanner } from "@/components/art-banner";
import { CourseIndex } from "@/components/course-index";
import { UNITS } from "@/data/lessons";

export const metadata: Metadata = {
  title: "Lessons",
  description: "A course in Church Latin in five units, every example taken from the Mass.",
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10">
      <div className="grid items-end gap-8 md:grid-cols-[1fr_22rem]">
        <div>
          <h1>Latin foundations</h1>
          <p className="mt-4 max-w-[60ch] text-lg">
            Seventeen lessons that teach the grammar of Church Latin from the words you already hear
            at Mass. Take them in order. Each one ends with a short practice.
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
