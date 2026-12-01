import type { Metadata } from "next";
import { Suspense } from "react";
import SubHero from "@/components/sub/SubHero";
import ResourceBrowser from "@/components/sub/ResourceBrowser";
import { ConsultBanner } from "@/components/sub/parts";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "자료실", description: "카탈로그 · 시공 설명서 · 도면 · 설치 영상. 로그인 없이 자료 종류와 도어별로 찾아 바로 받으세요." };

/**
 * 자료실 (prd-05) — 필터 한 페이지. 상단 메뉴의 카탈로그 · 시공 설명서 · 도면 · 설치 영상은 필터가 걸린 같은 페이지로 온다.
 * 로그인 · 연락처 입력 없이 바로 받는다. 없는 자료는 "없음"으로 끝내지 않고 요청으로 받는다.
 */
export default function ResourcesPage() {
  return (
    <>
      <SubHero eyebrow="Resources" title={["자료실"]} lead="로그인 없이 바로 받을 수 있습니다. 자료 종류와 도어를 골라 필요한 것만 찾으세요." />
      <section className="pb-8">
        <Container>
          <Suspense fallback={<div className="h-40" />}>
            <ResourceBrowser />
          </Suspense>
        </Container>
      </section>
      <ConsultBanner eyebrow="Support" title={["자료를 보다가", "궁금한 점이 생기셨나요?"]} lead="시공 순서, 치수, 현장 조건은 기술 상담으로 바로 답해 드립니다."
        actions={[{ href: "/quote?type=tech", label: "기술 상담" }, { href: "/showroom#visit", label: "쇼룸 방문 신청" }]} />
    </>
  );
}
