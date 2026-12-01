import { notFound } from "next/navigation";
import { PAGES, titleOf } from "@/design-system/site/registry";

type P = { params: Promise<{ slug?: string[] }> };
export function generateStaticParams() {
  return Object.keys(PAGES).map((k) => ({ slug: k ? k.split("/") : [] }));
}
export async function generateMetadata({ params }: P) {
  const { slug = [] } = await params;
  return { title: `${titleOf(slug.join("/"))} | OPK Design System` };
}
export default async function DsPage({ params }: P) {
  const { slug = [] } = await params;
  const Page = PAGES[slug.join("/")];
  if (!Page) notFound();
  return <Page />;
}
