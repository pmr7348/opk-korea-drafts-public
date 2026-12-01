import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CasesExplorer from "@/components/CasesExplorer";
import QuoteCTA from "@/components/QuoteCTA";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "시공 사례" };

export default function CasesPage() {
  return (
    <>
      <PageHero section="3" current="/cases" crumbs={[{ label: "시공 사례" }]} eyebrow="Projects" title={["현장에서", "검증된 시스템"]} lead="단지, 평형, 사용 도어로 시공 사례를 찾아보세요." />
      <Container className="pb-32 pt-16"><CasesExplorer /></Container>
      <QuoteCTA />
    </>
  );
}
