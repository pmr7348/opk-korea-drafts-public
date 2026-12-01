/**
 * OPK 디자인 시스템 문서 — 메뉴 구조 (2026-11-25)
 * 틀은 SEED(seed-design.io) / 원티드 Montage 문서를 참고: 위 탭(큰 갈래) → 왼쪽 묶음 → 오른쪽 「이 페이지」.
 * 부품은 Montage 처럼 쓰임새 묶음(행동 / 고르기 / 내용 / 알림)으로 나눔.
 */
export type NavItem = { slug: string; title: string; en?: string; badge?: "SEED" | "OPK" };
export type NavGroup = { title: string; items: NavItem[] };
export type NavTab = { key: string; title: string; href: string; overview?: string; groups: NavGroup[] }; /* overview: 11-26 개요 페이지 슬러그 (Montage 처럼 메뉴 맨 위 「개요 →」) */

export const TABS: NavTab[] = [
  {
    key: "start",
    title: "시작하기",
    href: "/ds",
    groups: [
      {
        title: "시작하기",
        items: [
          { slug: "", title: "OPK 디자인 시스템", en: "Overview" },
          { slug: "get-started/tokens", title: "디자인 토큰", en: "Design token" },
          { slug: "get-started/checklist", title: "화면 점검표", en: "Checklist" },
          { slug: "get-started/principles", title: "디자인 원칙", en: "Principles" },
        ],
      },
    ],
  },
  {
    key: "foundations",
    title: "파운데이션",
    href: "/ds/foundations",
    overview: "foundations",
    groups: [
      {
        title: "파운데이션",
        items: [
          { slug: "foundations/color", title: "색", en: "Color" },
          { slug: "foundations/typography", title: "글자", en: "Typography" },
          { slug: "foundations/spacing", title: "간격", en: "Spacing" },
          { slug: "foundations/layout", title: "레이아웃", en: "Layout" },
          { slug: "foundations/radius", title: "모서리", en: "Radius" },
          { slug: "foundations/elevation", title: "선과 그림자", en: "Line & Elevation" },
          { slug: "foundations/photo", title: "사진 위 유리", en: "On photo" },
          { slug: "foundations/iconography", title: "아이콘", en: "Iconography" },
          { slug: "foundations/motion", title: "움직임", en: "Motion" },
          { slug: "foundations/writing", title: "글쓰기", en: "Writing" },
        ],
      },
    ],
  },
  {
    key: "components",
    title: "컴포넌트",
    href: "/ds/components",
    overview: "components",
    groups: [
      {
        title: "행동",
        items: [
          { slug: "components/button", title: "버튼", en: "Button", badge: "OPK" },
          { slug: "components/text-link", title: "글 링크", en: "Text link", badge: "OPK" },
          { slug: "components/play-button", title: "사진 위 재생 버튼", en: "Play button", badge: "OPK" },
        ],
      },
      {
        title: "이동",
        items: [
          { slug: "components/tabs", title: "탭", en: "Tabs", badge: "SEED" },
          { slug: "components/breadcrumb", title: "경로", en: "Breadcrumb", badge: "OPK" },
          { slug: "components/section-bar", title: "구간 이동 막대", en: "Section bar", badge: "OPK" },
          { slug: "components/pagination", title: "페이지네이션", en: "Pagination", badge: "OPK" },
          { slug: "components/icon-button", title: "아이콘 버튼", en: "Icon button", badge: "OPK" },
          { slug: "components/slide-dots", title: "슬라이드 점", en: "Slide dots", badge: "OPK" },
        ],
      },
      {
        title: "화면 위에 뜨는 것",
        items: [
          { slug: "components/sheet", title: "시트", en: "Sheet", badge: "OPK" },
          { slug: "components/action-bar", title: "아래 신청 막대", en: "Action bar", badge: "OPK" },
          { slug: "components/fab", title: "떠 있는 버튼", en: "Floating button", badge: "OPK" },
        ],
      },
      {
        title: "고르기와 입력",
        items: [
          { slug: "components/chip", title: "칩", en: "Chip", badge: "SEED" },
          { slug: "components/choice-card", title: "고르는 사진 카드", en: "Choice card", badge: "OPK" },
          { slug: "components/checkbox", title: "체크박스", en: "Checkbox", badge: "SEED" },
          { slug: "components/text-field", title: "입력칸", en: "Text field", badge: "SEED" },
        ],
      },
      {
        title: "내용",
        items: [
          { slug: "components/section-head", title: "구간 머리", en: "Section head", badge: "OPK" },
          { slug: "components/card", title: "카드", en: "Card", badge: "OPK" },
          { slug: "components/badge", title: "배지", en: "Badge", badge: "OPK" },
          { slug: "components/check", title: "체크 목록", en: "Check list", badge: "OPK" },
          { slug: "components/faq", title: "자주 묻는 질문", en: "FAQ", badge: "OPK" },
          { slug: "components/table", title: "표", en: "Table", badge: "OPK" },
          { slug: "components/steps", title: "단계 표시", en: "Steps", badge: "OPK" },
          { slug: "components/info-rows", title: "정보 줄", en: "Info rows", badge: "OPK" },
        ],
      },
      {
        title: "알림",
        items: [{ slug: "components/callout", title: "안내 상자", en: "Callout", badge: "SEED" }],
      },
    ],
  },
  {
    key: "updates",
    title: "업데이트",
    href: "/ds/updates",
    groups: [
      {
        title: "업데이트",
        items: [
          { slug: "updates", title: "변경 기록", en: "Updates" },
          { slug: "updates/site-qa", title: "사이트 반영 현황", en: "Site QA" },
        ],
      },
    ],
  },
];

export const ALL: (NavItem & { tab: string })[] = TABS.flatMap((t) => [...(t.overview !== undefined ? [{ slug: t.overview, title: `${t.title} 개요`, en: "Overview", tab: t.key }] : []), ...t.groups.flatMap((g) => g.items.map((i) => ({ ...i, tab: t.key })))]);
export const hrefOf = (slug: string) => (slug ? `/ds/${slug}` : "/ds");
export const tabOf = (slug: string) => ALL.find((i) => i.slug === slug)?.tab ?? "start";
