import { designs, liveMethods, SPACES, STYLES, styleOf } from "@/content/site";

/**
 * GNB 도어 메가 메뉴 데이터 — 기획(dasom-v2) CHeader DOOR_VIEWS 와 같은 기준 (11-23)
 * 항목을 누르면 같은 목록(/doors/all)이 그 조건으로 걸러져 열림 · 항목 옆 숫자 = 디자인 개수
 * 공간 개수는 /doors/all 과 같은 기준(그 공간에 어울리는 방식의 디자인만)
 */
export type MenuItem = { label: string; href: string; n: number };

// 11-24 GNB 일관성: 큰 메뉴만 「포켓 / 행거」로 줄여 작은 메뉴(「포켓도어 / 행거도어」)와 이름이 달랐던 것 →
// 사이트 공통 이름 그대로, 띄어 쓴 「 도어」만 뺌(퍼펙트 슬라이딩 도어 → 퍼펙트 슬라이딩, 포켓도어는 그대로)
export const shortMethod = (name: string) => name.replace(/\s+도어$/, "");

export const DOOR_ALL = { label: "문 전체 보기", href: "/doors/all", n: designs.length };

export const DOOR_VIEWS: { t: string; cols?: 2; items: MenuItem[] }[] = [
  {
    t: "공간",
    items: SPACES.map((s) => ({
      label: s,
      href: `/doors/all?space=${encodeURIComponent(s)}`,
      n: designs.filter((d) => d.space === s && !!liveMethods.find((m) => m.slug === d.method)?.fits.includes(s)).length,
    })),
  },
  { t: "여는 방식", cols: 2, items: liveMethods.map((m) => ({ label: shortMethod(m.name), href: `/doors/all?method=${m.slug}`, n: designs.filter((d) => d.method === m.slug).length })) },
  { t: "느낌", items: STYLES.map((st) => ({ label: st.key, href: `/doors/all?style=${encodeURIComponent(st.key)}`, n: designs.filter((d) => styleOf(d.name) === st.key).length })) },
];

export const DOOR_HELP = [
  { label: "맞는 문 찾기", href: "/doors#finder" },
  { label: "방식 알아보기", href: "/doors" },
  // 비교 페이지(/doors/compare)는 6단계 — 그 전까지 방식 페이지의 「두 디자인을 나란히」
  { label: "디자인 비교", href: "/doors/compare" },
  { label: "3D로 둘러보기", href: "/experience" },
];

export const DOOR_CARD = { img: "/media/generated/showroom-try.webp", tag: "SHOWROOM", title: "파주 쇼룸 / 오픈 준비 중", href: "/showroom" };
