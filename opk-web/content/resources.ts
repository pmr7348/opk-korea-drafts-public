import type { DoorKey } from "./doors";

/**
 * 자료실 데이터 (Docs/prd-05-resources.md 8장).
 * file 이 null 이면 받기 대신 "자료 요청" (도면은 "도면 요청", 영상은 "영상 요청").
 * public 이 false 인 자료는 목록에 내지 않는다 (예: 한국어 자막 전 중국어 영상).
 */
export type ResType = "catalog" | "manual" | "drawing" | "video";
export type Lang = "ko" | "en" | "zh";
export type Resource = {
  id: string;
  name: string;
  type: ResType;
  door: DoorKey | "all";
  lang: Lang | null;
  format: string;
  size?: string;
  pages?: number;
  duration?: string;
  /** 도면 종류 */
  kind?: string;
  file: string | null;
  public: boolean;
  note?: string;
};

export const RES_TYPES: { key: ResType; label: string; request: string; desc: string }[] = [
  { key: "catalog", label: "카탈로그", request: "자료 요청", desc: "도어 · 부품 · 사양을 담은 PDF" },
  { key: "manual", label: "시공 설명서", request: "자료 요청", desc: "도어별 설치 순서 · 치수 · 주의 사항" },
  { key: "drawing", label: "도면", request: "도면 요청", desc: "설계에 넣을 CAD(DWG)" },
  { key: "video", label: "설치 영상", request: "영상 요청", desc: "도어별 3D 설치 · 결합 영상" },
];
export const LANG_LABEL: Record<Lang, string> = { ko: "한국어판", en: "영어판", zh: "중국어판" };

const DOOR_KEYS: DoorKey[] = ["perfect-sliding", "two-panel-sliding", "bi-parting-sliding", "pocket", "hidden-hanger", "folding", "pivot", "swing"];

export const resources: Resource[] = [
  // 카탈로그 — 공개 허락 확인 중 (시안에서는 표시)
  { id: "cat-2025", name: "2025 OPK Perfect System 카탈로그", type: "catalog", door: "all", lang: null, format: "PDF", pages: 268, file: "/files/2025-opk-perfect-system-catalog.pdf", public: true, note: "한국어판 여부 · 공개 허락 확인 중" },
  { id: "cat-hidden-2026", name: "히든형 제품 소개 2026", type: "catalog", door: "hidden-hanger", lang: null, format: "PDF", file: "/files/hidden-2026.pdf", public: true, note: "공개 허락 확인 중" },
  { id: "cat-3doors", name: "opk PERFECT 3 DOORS", type: "catalog", door: "perfect-sliding", lang: "en", format: "PDF", file: "/files/opk-perfect-3-doors.pdf", public: true },
  { id: "cat-3linkage", name: "Perfect System 3 Linkage Door 카탈로그", type: "catalog", door: "perfect-sliding", lang: "en", format: "PDF", file: "/files/perfect-3linkage-door-catalog.pdf", public: true },
  { id: "cat-a01g", name: "Perfect A01G-2 Hanging Overlap Sliding Doors 카탈로그", type: "catalog", door: "two-panel-sliding", lang: "en", format: "PDF", file: "/files/perfect-a01g-2-catalog.pdf", public: true },
  { id: "cat-door-pdfs", name: "도어별 제품 PDF", type: "catalog", door: "all", lang: "en", format: "PDF", file: null, public: false, note: "다른 제품 PDF가 섞여 재확인 필요" },
  { id: "cat-opk-de", name: "OPK DE 브랜드 소개서", type: "catalog", door: "all", lang: null, format: "PDF", file: null, public: false, note: "초안 작업 중" },

  // 시공 설명서 — 공식 사이트 파일이 확인된 것만 받기. 나머지는 요청
  { id: "man-p0208", name: "Stacking 3 Doors 시공 설명서(P0208-637)", type: "manual", door: "perfect-sliding", lang: "en", format: "PDF", file: "/files/p0208-637-stacking-3-doors.pdf", public: true },
  { id: "man-a02g", name: "3 Linkage Door 시공 설명서(A02-G)", type: "manual", door: "perfect-sliding", lang: "en", format: "PDF", file: "/files/perfect-a02-g-3-linkage.pdf", public: true },
  { id: "man-a21", name: "Synchronized Linkage Door 시공 설명서(A21)", type: "manual", door: "bi-parting-sliding", lang: "en", format: "PDF", file: "/files/perfect-a21-synchronized.pdf", public: true },
  ...(["two-panel-sliding", "pocket", "hidden-hanger", "folding", "pivot", "swing"] as DoorKey[]).map((door) => ({
    id: `man-${door}`, name: "시공 설명서", type: "manual" as const, door, lang: "en" as const, format: "PDF", file: null, public: true, note: "한국어판 결정 대기",
  })),

  // 도면 — 본사 제공 여부 확인 중. 전부 요청
  ...DOOR_KEYS.map((door) => ({ id: `dwg-${door}`, name: "단면도 · 평면도", type: "drawing" as const, door, lang: null, format: "DWG", kind: "단면(천장 노출 · 매립) · 평면", file: null, public: true })),

  // 설치 영상 — 시안: 실제 설치 영상 업로드 전까지 동작 영상으로 대체 재생
  { id: "vid-2door", name: "2연동 슬라이딩 도어 설치", type: "video", door: "two-panel-sliding", lang: "en", format: "MP4", duration: "3:36", file: "/media/sys-2-doors.mp4", public: true },
  { id: "vid-2door-ko", name: "2연동 중문 설치 방법", type: "video", door: "two-panel-sliding", lang: null, format: "MP4", file: "/media/sys-2-doors.mp4", public: true },
  { id: "vid-3door", name: "3연동 설치", type: "video", door: "perfect-sliding", lang: "zh", format: "MP4", duration: "5:53", file: null, public: false, note: "한국어 자막 후 공개" },
  { id: "vid-4door", name: "4연동 설치", type: "video", door: "perfect-sliding", lang: "zh", format: "MP4", file: null, public: false, note: "한국어 자막 후 공개" },
  { id: "vid-biparting", name: "양개 슬라이딩 알루미늄 · 유리 결합", type: "video", door: "bi-parting-sliding", lang: "en", format: "MP4", duration: "2:26", file: "/media/sys-synchro.mp4", public: true },
  { id: "vid-pivot", name: "피벗 도어 설치", type: "video", door: "pivot", lang: "en", format: "MP4", duration: "3:31", file: "/media/sys-folding-pivot.mp4", public: true },
  { id: "vid-pivot-glass", name: "피벗 도어 프로파일 · 유리 결합", type: "video", door: "pivot", lang: "en", format: "MP4", file: "/media/sys-folding-pivot.mp4", public: true },
  { id: "vid-pivot-ecc", name: "편심 피벗 도어 설치", type: "video", door: "pivot", lang: null, format: "MP4", file: null, public: false, note: "편심 판매 확정 시에만 공개" },
  { id: "vid-damper", name: "댐퍼 해체 · 결합", type: "video", door: "all", lang: null, format: "MP4", file: "/media/sys-3-doors.mp4", public: true },
  ...(["pocket", "hidden-hanger", "folding", "swing"] as DoorKey[]).map((door) => ({
    id: `vid-${door}`, name: "설치 영상", type: "video" as const, door, lang: null, format: "MP4", file: null, public: true,
  })),
];

export const publicResources = resources.filter((r) => r.public);
export const isResType = (v: string | null | undefined): v is ResType => RES_TYPES.some((t) => t.key === v);

/** 자료 요청 → 문의 폼 자동 입력 */
export function requestHref(r: { name: string; door: DoorKey | "all" }, doorName?: string) {
  const q = new URLSearchParams({ type: "resource", msg: `요청 자료: ${r.name} / 도어: ${doorName ?? "전체"}` });
  if (r.door !== "all") q.set("door", r.door);
  return `/quote?${q.toString()}`;
}
export const hasVideo = (door: DoorKey) => publicResources.some((r) => r.type === "video" && r.door === door && r.file);
