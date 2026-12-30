import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextPage } from "@/components/text-page";
import { MASS_TEXTS } from "@/data/mass";

export const dynamicParams = false;
export const generateStaticParams = () => MASS_TEXTS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return MASS_TEXTS.find((t) => t.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const text = await find(params);
  return { title: text && `${text.title}, ${text.english}`, description: text?.intro };
}

export default async function MassTextPage({ params }: Props) {
  const text = await find(params);
  if (!text) notFound();
  return (
    <TextPage key={text.slug} text={text} all={MASS_TEXTS} base="/mass" indexLabel="The Ordinary of the Mass" marks="mass" />
  );
}
