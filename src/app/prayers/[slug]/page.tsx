import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextPage } from "@/components/text-page";
import { PRAYERS } from "@/data/prayers";

export const dynamicParams = false;
export const generateStaticParams = () => PRAYERS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return PRAYERS.find((t) => t.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const text = await find(params);
  return { title: text && `${text.title}, ${text.english}`, description: text?.intro };
}

export default async function PrayerPage({ params }: Props) {
  const text = await find(params);
  if (!text) notFound();
  return (
    <TextPage key={text.slug} text={text} all={PRAYERS} base="/prayers" indexLabel="Common prayers" marks="prayer" />
  );
}
