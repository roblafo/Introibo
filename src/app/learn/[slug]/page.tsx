import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtBanner } from "@/components/art-banner";
import { LessonBlock } from "@/components/lesson-blocks";
import { LessonPractice } from "@/components/lesson-practice";
import { VoiceNotice } from "@/components/listen-button";
import { LESSONS, findLesson } from "@/data/lessons";

export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const place = findLesson((await params).slug);
  return { title: place?.lesson.title, description: place?.lesson.goal };
}

export default async function LessonPage({ params }: Props) {
  const place = findLesson((await params).slug);
  if (!place) notFound();
  const { lesson, unit, unitNumber, previous, next } = place;

  return (
    <article className="mx-auto max-w-3xl px-5 pt-8">
      <ArtBanner id={lesson.art} className="h-56 sm:h-72" sizes="(min-width: 48rem) 45rem, 100vw" priority />
      <p className="mt-8 text-sm">
        <Link href={`/learn#module-${unitNumber}`} className="link">
          Module {unitNumber}: {unit.title}
        </Link>
      </p>
      <h1 className="mt-2">{lesson.title}</h1>
      <p className="mt-4 text-lg text-faded">{lesson.goal}</p>
      <div className="mt-6">
        <VoiceNotice />
      </div>

      <div className="mt-8 space-y-8">
        {lesson.blocks.map((block, i) => (
          <LessonBlock key={i} block={block} id={`${lesson.slug}.${i}`} />
        ))}
      </div>

      <div className="mt-16">
        <LessonPractice
          key={lesson.slug}
          slug={lesson.slug}
          exercises={lesson.exercises}
          next={next ? { slug: next.slug, title: next.title } : null}
        />
      </div>

      {previous && (
        <p className="mt-12 text-sm">
          Previous lesson:{" "}
          <Link href={`/learn/${previous.slug}`} className="link">
            {previous.title}
          </Link>
        </p>
      )}
    </article>
  );
}
