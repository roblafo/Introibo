"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useProgress } from "@/lib/progress/use-progress";

interface UnitEntry {
  title: string;
  latin: string;
  summary: string;
  lessons: { slug: string; title: string; minutes: number }[];
}

/** The course laid out like the index of a missal. */
export function CourseIndex({ units }: { units: UnitEntry[] }) {
  const { progress } = useProgress();
  return (
    <>
    <nav aria-label="Modules" className="mt-10 border-y border-gold py-4">
      <ol className="columns-1 gap-x-10 sm:columns-2 lg:columns-3">
        {units.map((unit, u) => {
          const done = unit.lessons.filter((l) => progress.lessons[l.slug]).length;
          return (
            <li key={unit.title} className="break-inside-avoid">
              <a href={`#module-${u + 1}`} className="flex items-baseline gap-2 py-1.5 hover:text-burgundy">
                <span className="w-6 shrink-0 font-latin text-lg font-semibold text-burgundy">{u + 1}</span>
                <span className="text-[0.95rem]">{unit.title}</span>
                <span className="ml-auto shrink-0 text-sm text-faded">
                  {done > 0 ? `${done} of ${unit.lessons.length}` : unit.lessons.length}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
    <ol className="mt-14 space-y-14">
      {units.map((unit, u) => (
        <li
          key={unit.title}
          id={`module-${u + 1}`}
          className="grid gap-x-10 gap-y-4 md:grid-cols-[17rem_1fr]"
        >
          <div className="md:sticky md:top-28 md:self-start">
            <p className="font-latin text-xl font-semibold text-burgundy">
              Module {u + 1}: <span lang="la">{unit.latin}</span>
            </p>
            <h2 className="mt-1">{unit.title}</h2>
            <p className="mt-2 text-sm text-faded">{unit.summary}</p>
          </div>
          <ol className="border-t border-hairline">
            {unit.lessons.map((lesson) => {
              const done = progress.lessons[lesson.slug];
              return (
                <li key={lesson.slug}>
                  <Link
                    href={`/learn/${lesson.slug}`}
                    className="flex items-baseline gap-3 border-b border-hairline py-3.5 hover:text-burgundy"
                  >
                    <span className="font-latin text-xl font-semibold leading-snug">{lesson.title}</span>
                    <span className="leader hidden self-center sm:block" aria-hidden="true" />
                    <span className="ml-auto shrink-0 text-sm text-faded">
                      {done ? (
                        <span className="flex items-center gap-1.5 font-medium text-moss">
                          <Check className="size-4" aria-hidden="true" /> Done
                        </span>
                      ) : (
                        `${lesson.minutes} min`
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </li>
      ))}
    </ol>
    </>
  );
}
