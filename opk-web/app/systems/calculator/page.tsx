import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Calculator from "@/components/Calculator";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "문 폭 계산기", description: "개구부 치수로 3연동 중문 문짝 크기를 계산합니다." };

export default function CalculatorPage() {
  return (
    <>
      <PageHero section="1" current="/systems/calculator" crumbs={[{ href: "/systems", label: "중문 시스템" }, { label: "문 폭 계산기" }]} eyebrow="Calculator" title={["개구부만 재면", "문짝 크기가 나옵니다"]} lead="3연동 중문 기준입니다. 계산 결과는 그대로 견적 문의서에 채워집니다." />
      <Container className="pb-32 pt-16"><Calculator /></Container>
    </>
  );
}
