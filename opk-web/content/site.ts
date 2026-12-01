import { doors } from "./doors";
import { companyTabs } from "./company";
import { techSections } from "./tech";
import { RES_TYPES } from "./resources";
import { cases } from "./misc";

export type Status = "main" | "core" | "check" | "later";
export type PageEntry = { id: string; title: string; path: string; status: Status; note?: string; level?: 2; sub?: string; soon?: boolean };
export type Brand = "korea" | "de";
export type Section = { id: string; title: string; en: string; href: string; inNav: boolean; pages: PageEntry[]; desc: string; brand?: Brand };

export const STATUS_LABEL: Record<Status, string> = {
  main: "메인 제품",
  core: "오픈 필수",
  check: "확인 필요",
  later: "후순위 · 오픈 후",
};

/** 사이트맵 — Docs/prd-02~06 기준 (2026-10-20). 견적 문의는 모든 화면에 고정 */
export const sections: Section[] = [
  {
    id: "5", title: "회사", en: "Company", href: "/company", inNav: true,
    desc: "OPK가 어떤 회사인지 확인하세요",
    pages: companyTabs.map((t, i) => ({
      id: `5.${i + 1}`, title: t.title, path: t.path,
      status: (t.key === "manufacturing" || t.key === "global" ? "check" : "core") as Status,
      note: ({ manufacturing: "직원 수 · 면적 · 인증은 이대곤 님 확정 후 노출", global: "판매 국가 수 · 진출 연표 · 납품처는 확인 후 노출", brands: "1차는 OPK DE 하나. 브랜드 배열에 추가하면 페이지가 생김", "opk-korea": "연락처 · 법인 표현 확정 후 입력" } as Record<string, string>)[t.key],
    })),
  },
  {
    id: "1", title: "도어 시스템", en: "Door Systems", href: "/doors", inNav: true,
    desc: "현장에 맞는 문을 고르세요",
    pages: [
      { id: "1.0", title: "도어 시스템 전체", sub: "8종 한눈에", path: "/doors", status: "core", note: "메뉴 이름 '도어 시스템'은 가안" },
      ...doors.map((d, i) => ({
        id: `1.${i + 1}`, title: d.name.replace("(중앙)", ""), sub: d.alias,
        path: `/doors/${d.key}`, status: (d.main ? "main" : "core") as Status,
        note: d.pending[0],
      })),
    ],
  },
  {
    id: "2", title: "기술", en: "Technology", href: "/technology", inNav: true,
    desc: "OPK 하드웨어가 다른 이유",
    pages: techSections.map((s, i) => ({ id: `2.${i}`, title: s.title, path: s.path, status: "core" as Status })),
  },
  {
    id: "4", title: "자료실", en: "Resources", href: "/resources", inNav: true,
    desc: "로그인 없이 바로 받으세요",
    pages: RES_TYPES.map((t, i) => ({ id: `4.${i + 1}`, title: t.label, path: `/resources?type=${t.key}`, status: "core" as Status })),
  },
  {
    id: "S", title: "쇼룸", en: "Showroom", href: "/showroom", inNav: true,
    desc: "직접 열고 닫아 보세요",
    pages: [
      { id: "S.1", title: "파주 쇼룸 안내", path: "/showroom", status: "core", note: "오픈 12월 예정 · 주소 확인 중" },
      { id: "S.2", title: "방문 신청", sub: "전화 · 폼", path: "/showroom#visit", status: "core" },
      { id: "S.3", title: "예약 시스템", sub: "다음 버전", path: "/showroom#visit", status: "later", soon: true },
    ],
  },
  {
    id: "Q", title: "견적 문의", en: "Quote", href: "/quote", inNav: false,
    desc: "헤더 고정 버튼 · 모든 페이지의 종착점",
    pages: [
      { id: "Q.1", title: "견적 문의", path: "/quote", status: "core", note: "메인은 이메일 문의, 전화 · 카카오톡 병행" },
      { id: "Q.2", title: "문의 완료", path: "/quote/complete", status: "core", level: 2 },
    ],
  },
  {
    id: "X", title: "메뉴 밖 페이지", en: "Other", href: "/cases", inNav: false,
    desc: "GNB에 없지만 연결되는 페이지",
    pages: [
      { id: "X.5", title: "시공 사례", path: "/cases", status: "later", note: "쇼룸 오픈 후 국내 사례로 채움" },
      { id: "X.6", title: "사례 상세", path: `/cases/${cases[0].id}`, status: "later", level: 2 },
      { id: "X.7", title: "시공 교육", path: "/cases/education", status: "core" },
      { id: "U.5", title: "통합 검색", path: "/search", status: "core" },
      { id: "U.6", title: "개인정보처리방침", path: "/privacy", status: "core" },
      { id: "U.7", title: "이용약관", path: "/terms", status: "core" },
      { id: "U.8", title: "404", path: "/404-preview", status: "core" },
    ],
  },
];

export const navSections = sections.filter((s) => s.inNav);
export const allPages: (PageEntry & { section: string })[] = [
  { id: "0", title: "OPK KOREA 홈", path: "/", status: "core", section: "홈" },
  ...sections.flatMap((s) => s.pages.map((p) => ({ ...p, section: s.title }))),
];

export function findPage(pathname: string) {
  const exact = allPages.find((p) => p.path === pathname);
  if (exact) return exact;
  if (pathname.startsWith("/cases/c")) return allPages.find((p) => p.id === "X.6");
  return undefined;
}
