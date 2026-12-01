import type { Metadata } from "next";
import SearchClient from "@/components/SearchClient";
import { Breadcrumb, Container } from "@/components/ui";

export const metadata: Metadata = { title: "검색", robots: { index: false } };

export default function SearchPage() {
  return (
    <section className="pt-[72px]">
      <Container className="pb-32 pt-10">
        <Breadcrumb items={[{ label: "검색" }]} />
        <SearchClient />
      </Container>
    </section>
  );
}
