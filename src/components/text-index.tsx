import Link from "next/link";
import type { LatinText } from "@/data/types";

export function TextIndex({
  groups,
  base,
}: {
  groups: { title: string; texts: LatinText[] }[];
  base: "/mass" | "/prayers";
}) {
  return (
    <div className="mt-12 space-y-12">
      {groups.map((group) => (
        <section key={group.title} className="grid gap-x-10 gap-y-3 md:grid-cols-[17rem_1fr]">
          <h2>{group.title}</h2>
          <ul className="border-t border-hairline">
            {group.texts.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`${base}/${t.slug}`}
                  className="flex flex-wrap items-baseline gap-x-3 border-b border-hairline py-3.5 hover:text-burgundy"
                >
                  <span lang="la" className="font-latin text-2xl font-semibold">
                    {t.title}
                  </span>
                  <span className="leader hidden self-center sm:block" aria-hidden="true" />
                  <span className="basis-full text-sm text-faded sm:basis-auto">{t.english}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
