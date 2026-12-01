import { H2, LinkCards } from "@/components/ds/blocks";
import { Band } from "@/components/ds/band";
import { DS_SECTIONS } from "@/content/ds/nav";
import { TOKENS, tokensBy } from "@/content/ds/tokens";

export const metadata = { title: "파운데이션" };

const DESC: Record<string, string> = {
  tokens: "원색 → 의미 → 역할 3단, 이름 규칙, SEED 연결",
  color: `팔레트 ${tokensBy("--opk-color-palette").length}색과 글자 / 바탕 / 선 역할색, 대비`,
  typography: "서체, t1 ~ t14 크기, 역할별 글자, 제목 단계",
  spacing: "4px 단위 간격, 역할 간격, 누르는 곳 크기",
  layout: "4칸 격자, 바깥 여백, 칸 안쪽 여백, 화면 폭 기준",
  shape: "직각, 1px 선, 진한 선과 연한 선",
  iconography: "24칸 선 아이콘, 화살표, 초록 강조",
  motion: "등장, 사진 확대, 3D 열림, 아침 / 저녁 전환",
  accessibility: "대비, 누르는 곳, 키보드, 움직임 줄이기, 대체 글",
};

export default function Foundations() {
  const pages = DS_SECTIONS.find((s) => s.key === "foundations")!.pages.slice(1);
  return (
    <>
      <Band
        k="03 Foundations"
        title="파운데이션"
        desc={`화면을 이루는 가장 작은 재료예요. 모든 값은 디자인 토큰 ${TOKENS.length}개로 정해져 있고, 컴포넌트와 페이지는 이 토큰만 써요.`}
        items={pages.map((p) => ({ href: p.href, label: p.title, en: p.en }))}
      />
      <H2 id="pages">파운데이션 목록</H2>
      <LinkCards items={pages.map((p) => ({ href: p.href, k: p.en ?? "", title: p.title, desc: DESC[p.href.split("/").pop() ?? ""] ?? "" }))} />
    </>
  );
}
