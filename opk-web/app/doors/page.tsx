import type { Metadata } from "next";
import Link from "next/link";
import SubHero from "@/components/sub/SubHero";
import DoorCard, { MainDoorCard } from "@/components/sub/DoorCard";
import { ArrowIcon, BigWord, Btn, DARK_BG, Head, LinkCards } from "@/components/sub/parts";
import { Container } from "@/components/ui";
import { doors, mainDoor } from "@/content/doors";

export const metadata: Metadata = { title: "도어 시스템", description: "하나의 Perfect System이 여덟 가지 문에 쓰입니다. 열리는 모양으로 현장의 문을 고르고, 들어가는 하드웨어를 확인하세요." };

/**
 * 도어 시스템 목록 (prd-03 4-1) — 이름을 몰라도 "열리는 방식 한 줄 + 열리는 모양 아이콘"으로 현장의 문을 찾는다.
 * 필터 · 검색은 두지 않는다 (8종 고정).
 */
export default function DoorsPage() {
  const rest = doors.filter((d) => !d.main);
  return (
    <>
      <SubHero eyebrow="Door Systems" title={["하나의 Perfect System이", "여덟 가지 문에 쓰입니다"]}
        lead="문 이름은 업체마다 다릅니다. 열리는 모양을 보고 현장의 문을 골라 보세요. 그 문에 들어가는 하드웨어를 바로 확인할 수 있습니다."
        actions={<Btn href="/#applications" tone="soft">적용 영상 보기</Btn>} />

      <section className="bg-paper-2 py-16 md:py-24">
        <Container>
          {/* 메인 카드 */}
          <MainDoorCard door={mainDoor} />

          {/* 도어 카드 7개 + 고르기 도움 */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((d, i) => <DoorCard key={d.key} door={d} i={i + 1} />)}
            <Link href="/quote?type=tech" className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[32px] p-7 text-white" style={{ background: DARK_BG }}>
              <svg viewBox="0 0 200 200" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 text-mint opacity-[0.15]" aria-hidden>
                {[40, 70, 100].map((r) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" />)}
              </svg>
              <span className="relative w-fit rounded-full border border-[#8dd4bd] px-3 py-1 text-[13px] font-medium text-[#8dd4bd]">고르기 도움</span>
              <div className="relative">
                <p className="text-[24px] font-semibold leading-[1.35] tracking-[-0.03em]">어떤 방식이 맞는지<br />모르겠다면</p>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-white/60">도면이나 현장 사진을 보내 주세요. 담당자가 맞는 방식을 추천해 드립니다.</p>
                <span className="mt-6 inline-flex h-12 items-center gap-2 rounded-[12px] bg-white px-5 text-[15px] font-semibold text-[#191f28]">기술 상담 <ArrowIcon /></span>
              </div>
            </Link>
          </div>
        </Container>
      </section>

      {/* 자료 바로가기 */}
      <section className="section-y">
        <Container>
          <Head eyebrow="Resources" title={["전체 사양은", "카탈로그 한 권으로"]} lead="여덟 가지 도어의 부품과 사양을 한 번에 보려면 카탈로그를 받으세요. 로그인 없이 바로 받을 수 있습니다." />
          <LinkCards cols={2} items={[
            { href: "/resources?type=catalog", label: "카탈로그", title: ["2025 Perfect System", "카탈로그 받기"], visual: <BigWord>PDF</BigWord> },
            { href: "/resources", label: "자료실", title: ["시공 설명서 · 도면 · 설치 영상", "자료실에서 찾기"], visual: <BigWord>Docs</BigWord> },
          ]} />
        </Container>
      </section>
    </>
  );
}
