/**
 * 시안 a-2 (11-19): 커머스식 문 디자인 목록(DoorCatalog)에 넣을 데이터 — 방식 · 공간 · 느낌 페이지가 같이 씀.
 */
import { designs, getMethod, liveMethods, SPACE_INFO, SPACES, STYLE_SLUG, STYLES, styleOf, type Design } from "@/content/gk/site";

export type CatalogKind = "method" | "space" | "style";

const short = (n: string) => n.replace(/\s*도어$/, "");

/** 왼쪽 분류 이름을 누르면 나오는 목록 — 분류마다 첫 항목으로 */
export function catalogGroups(kind: CatalogKind) {
  return [
    { label: "문 방식", href: `/doors/${liveMethods[0].slug}`, current: kind === "method" },
    { label: "공간", href: `/doors/spaces/${SPACE_INFO[SPACES[0]].slug}`, current: kind === "space" },
    { label: "디자인 느낌", href: `/doors/styles/${STYLE_SLUG[STYLES[0].key]}`, current: kind === "style" },
    { label: "도어 전체 보기", href: "/doors" },
  ];
}

export const methodItems = (current: string) => liveMethods.map((m) => ({ label: m.name, href: `/doors/${m.slug}`, current: m.slug === current }));
export const spaceItems = (current: string) => SPACES.map((s) => ({ label: s, href: `/doors/spaces/${SPACE_INFO[s].slug}`, current: s === current }));
export const styleItems = (current: string) => STYLES.map((st) => ({ label: st.key, href: `/doors/styles/${STYLE_SLUG[st.key]}`, current: st.key === current }));

/** 디자인 → 카드 한 장 (필터용 방식 · 공간 · 느낌 값 포함) */
export function catalogDesign(d: Design) {
  const method = short(getMethod(d.method)?.name ?? d.method);
  return {
    key: `${d.method}/${d.slug}`,
    img: d.image.src,
    title: d.name,
    sub: `${method} / ${d.space}`,
    href: `/doors/${d.method}/${d.slug}`,
    badge: d.space,
    facets: { method, space: d.space, style: styleOf(d.name) },
  };
}

export const designsOfSpace = (space: string) => designs.filter((d) => d.space === space);
export const designsOfStyle = (style: string) => designs.filter((d) => styleOf(d.name) === style);
