import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SystemsExplorer from "@/components/SystemsExplorer";
import QuoteCTA from "@/components/QuoteCTA";
import { Button, Container } from "@/components/ui";

export const metadata: Metadata = { title: "중문 시스템", description: "용도 · 동작 · 문짝 하중으로 찾는 OPK DE 도어 시스템 8종" };

export default function SystemsPage() {
  return (
    <>
      <PageHero section="1" current="/systems" crumbs={[{ label: "중문 시스템" }]} eyebrow="OPK Perfect System" title={["Perfect System이", "적용되는 도어 8종"]} lead="용도와 여는 방식으로 맞는 시스템을 찾으세요. 도어마다 맞는 OPK 하드웨어가 들어갑니다.">
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/systems/compare" variant="line">사양 비교표</Button>
          <Button href="/hardware" variant="line">하드웨어로 찾기</Button>
          <Button href="/systems/calculator" variant="text">문 폭 계산기</Button>
        </div>
      </PageHero>
      <Container className="pb-32 pt-16">
        <SystemsExplorer />
      </Container>
      <QuoteCTA />
    </>
  );
}
