import { H2, LinkCards, P, Table } from "@/components/ds/blocks";
import { Band } from "@/components/ds/band";
import { DS_SECTIONS } from "@/content/ds/nav";

export const metadata = { title: "브랜드" };

const DESC: Record<string, string> = {
  "/ds/brand/logo": "로고 모양, 여백, 최소 크기, 바탕별 색",
  "/ds/brand/color": "초록 #6eb92b 와 잉크 #111 — 어디에 얼마나 쓰는지",
  "/ds/brand/typeface": "Satoshi(영문, 숫자) + Pretendard(한글)",
  "/ds/brand/graphic": "4칸 격자, 직각, 1px 선, 초록 점",
  "/ds/brand/imagery": "문 사진, 3D 열림 영상, 아침과 저녁, AI 연출 이미지 표시",
  "/ds/brand/voice": "B2C 해요체, B2B 하십시오체, 쓰지 않는 말",
};

export default function Brand() {
  const pages = DS_SECTIONS.find((s) => s.key === "brand")!.pages.slice(1);
  return (
    <>
      <Band k="02 Brand" title="브랜드" desc="OPK가 어떻게 보이고 어떻게 말하는지예요. 파운데이션의 토큰은 이 브랜드 결정에서 나와요." items={pages.map((p) => ({ href: p.href, label: p.title, en: p.en }))} />
      <H2 id="core">한 줄로</H2>
      <P>
        <b>Doors that move quietly.</b> 1996년부터 문을 움직이는 부품을 만든 회사가, 끝에서 천천히 멈추는 문을 한국 집에 달아 드려요. 화면도 문처럼 조용하고 정확해야 해요.
      </P>
      <Table
        head={["요소", "OPK", "토큰"]}
        rows={[
          ["대표색", "초록 #6eb92b — 점, 체크, 강조 칸에만 작게", <code key="a">color-bg-brand-solid</code>],
          ["잉크", "#111 — 제목, 진한 선, 검정 버튼", <code key="b">color-fg-neutral</code>],
          ["서체", "Satoshi(영문, 숫자) + Pretendard(한글)", <code key="c">font-size-t1 ~ t14</code>],
          ["모양", "직각, 1px 선, 4칸 격자", <code key="d">radius-none</code>],
          ["말투", "B2C 해요체, B2B 하십시오체", "docs/ux-writing"],
        ]}
      />
      <H2 id="pages">이 섹션에서 다룰 것</H2>
      <LinkCards items={pages.map((p) => ({ href: p.href, k: p.en ?? "", title: p.title, desc: DESC[p.href] ?? "", soon: !p.ready }))} />
    </>
  );
}
