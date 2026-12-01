/**
 * OPK 디자인 시스템 문서(/ds) 메뉴 — 위 탭(섹션) · 왼쪽 메뉴(페이지) · 이전 / 다음이 모두 이 목록을 따른다
 * ready=false 는 메뉴에 「준비 중」으로만 보이고 주소는 없음
 */
export type DsPage = { href: string; title: string; en?: string; ready: boolean; updated?: string; group?: string };
export type DsSection = { key: string; title: string; en: string; href: string; pages: DsPage[] };

const U = "2026-11-24";

export const DS_SECTIONS: DsSection[] = [
  {
    key: "overview",
    title: "오버뷰",
    en: "Overview",
    href: "/ds",
    pages: [
      { href: "/ds", title: "소개", en: "Introduction", ready: true, updated: U },
      { href: "/ds/overview/get-started", title: "시작하기", en: "Get started", ready: true, updated: U },
      { href: "/ds/overview/updates", title: "업데이트", en: "Updates", ready: true, updated: U },
    ],
  },
  {
    key: "brand",
    title: "브랜드",
    en: "Brand",
    href: "/ds/brand",
    pages: [
      { href: "/ds/brand", title: "브랜드 개요", en: "Overview", ready: true, updated: U },
      { href: "/ds/brand/logo", title: "로고", en: "Logo", ready: true, updated: U },
      { href: "/ds/brand/color", title: "브랜드 색", en: "Brand color", ready: true, updated: U },
      { href: "/ds/brand/typeface", title: "서체", en: "Typeface", ready: true, updated: U },
      { href: "/ds/brand/graphic", title: "그래픽 규칙", en: "Graphic", ready: true, updated: U },
      { href: "/ds/brand/imagery", title: "사진과 3D 연출", en: "Imagery", ready: true, updated: U },
      { href: "/ds/brand/voice", title: "말투", en: "Voice and tone", ready: true, updated: U },
    ],
  },
  {
    key: "foundations",
    title: "파운데이션",
    en: "Foundations",
    href: "/ds/foundations",
    pages: [
      { href: "/ds/foundations", title: "개요", en: "Overview", ready: true, updated: U },
      { href: "/ds/foundations/tokens", title: "디자인 토큰", en: "Design token", ready: true, updated: U, group: "토큰" },
      { href: "/ds/foundations/color", title: "색", en: "Color", ready: true, updated: U, group: "기본 재료" },
      { href: "/ds/foundations/typography", title: "글자", en: "Typography", ready: true, updated: U, group: "기본 재료" },
      { href: "/ds/foundations/spacing", title: "간격", en: "Spacing", ready: true, updated: U, group: "기본 재료" },
      { href: "/ds/foundations/layout", title: "격자", en: "Layout", ready: true, updated: U, group: "기본 재료" },
      { href: "/ds/foundations/shape", title: "모서리와 선", en: "Radius and stroke", ready: true, updated: U, group: "기본 재료" },
      { href: "/ds/foundations/iconography", title: "아이콘", en: "Iconography", ready: true, updated: U, group: "기본 재료" },
      { href: "/ds/foundations/motion", title: "움직임", en: "Motion", ready: true, updated: U, group: "기본 재료" },
      { href: "/ds/foundations/accessibility", title: "접근성", en: "Accessibility", ready: true, updated: U, group: "원칙" },
    ],
  },
  {
    key: "components",
    title: "컴포넌트",
    en: "Components",
    href: "/ds/components",
    pages: [
      { href: "/ds/components", title: "컴포넌트 개요", en: "Overview", ready: true, updated: U },
      { href: "/ds/components/button", title: "버튼", en: "Button", ready: true, updated: U, group: "행동과 탐색" },
      { href: "/ds/components/chip-tabs", title: "칩 탭", en: "Chip tabs", ready: true, updated: U, group: "행동과 탐색" },
      { href: "/ds/components/tabs", title: "탭", en: "Tabs", ready: true, updated: U, group: "행동과 탐색" },
      { href: "/ds/components/header", title: "헤더와 메뉴", en: "Header", ready: true, updated: U, group: "행동과 탐색" },
      { href: "/ds/components/footer", title: "푸터", en: "Footer", ready: true, updated: U, group: "행동과 탐색" },
      { href: "/ds/components/text-field", title: "입력칸", en: "Text field", ready: true, updated: U, group: "입력" },
      { href: "/ds/components/select", title: "선택칸", en: "Select", ready: true, updated: U, group: "입력" },
      { href: "/ds/components/dropdown", title: "드롭다운", en: "Dropdown", ready: true, updated: U, group: "입력" },
      { href: "/ds/components/chip", title: "선택 칩", en: "Chip", ready: true, updated: U, group: "입력" },
      { href: "/ds/components/checkbox", title: "체크박스", en: "Checkbox", ready: true, updated: U, group: "입력" },
      { href: "/ds/components/date-picker", title: "날짜 고르기", en: "Date picker", ready: true, updated: U, group: "입력" },
      { href: "/ds/components/attachment", title: "파일 첨부", en: "Attachment field", ready: true, updated: U, group: "입력" },
      { href: "/ds/components/day-eve", title: "아침 / 저녁", en: "Day and evening", ready: true, updated: U, group: "입력" },
      { href: "/ds/components/card", title: "카드", en: "Card", ready: true, updated: U, group: "내용" },
      { href: "/ds/components/door-card", title: "3D 열림 카드", en: "Door motion card", ready: true, updated: U, group: "내용" },
      { href: "/ds/components/section-head", title: "구간 머리", en: "Section head", ready: true, updated: U, group: "내용" },
      { href: "/ds/components/stats", title: "숫자 카드", en: "Stats", ready: true, updated: U, group: "내용" },
      { href: "/ds/components/accordion", title: "자주 묻는 질문", en: "Accordion", ready: true, updated: U, group: "내용" },
      { href: "/ds/components/badge", title: "배지", en: "Badge", ready: true, updated: U, group: "알림과 패널" },
      { href: "/ds/components/callout", title: "안내 상자", en: "Callout", ready: true, updated: U, group: "알림과 패널" },
      { href: "/ds/components/compare", title: "비교함", en: "Compare tray", ready: true, updated: U, group: "알림과 패널" },
      { href: "/ds/components/side-panel", title: "옆 패널", en: "Side panel", ready: true, updated: U, group: "알림과 패널" },
      { href: "/ds/components/step-form", title: "단계형 폼", en: "Step form", ready: true, updated: U, group: "패턴" },
      { href: "/ds/components/home-slides", title: "홈 슬라이드", en: "Home slides", ready: true, updated: U, group: "패턴" },
    ],
  },
];

export const dsSectionOf = (path: string) =>
  DS_SECTIONS.find((s) => s.key !== "overview" && (path === s.href || path.startsWith(s.href + "/"))) ?? DS_SECTIONS[0];

/** 이전 / 다음 — 정리된 페이지만 순서대로 */
export const dsFlat = DS_SECTIONS.flatMap((s) => s.pages.filter((p) => p.ready).map((p) => ({ ...p, section: s.title })));
export const dsPage = (path: string) => dsFlat.find((p) => p.href === path);
