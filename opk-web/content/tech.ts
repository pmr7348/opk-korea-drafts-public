import type { DoorKey, PartIcon } from "./doors";
import { draft, SHOW_DRAFT } from "./draft";

/**
 * 기술 페이지 데이터 (Docs/prd-04-technology.md 8장).
 * 저가형은 특정 업체 · 제품명 없이 "일반 저가형 하드웨어"로만 부른다.
 */
export const techSections = [
  { id: "intro", title: "왜 OPK인가", path: "/technology" },
  { id: "system", title: "시스템 구성", path: "/technology#system" },
  { id: "hidden", title: "숨김 하드웨어", path: "/technology#hidden" },
  { id: "damping", title: "감속 · 내구성", path: "/technology#damping" },
  { id: "finish", title: "마감 품질", path: "/technology#finish" },
] as const;

/** 차이 요약 카드 — 비교 문구 강도는 시장 위치 결정(대표님)에 따라 조정 */
export const diffs = [
  { key: "system", title: "시스템 구성", cheap: "부품을 따로 사서 조합", opk: "레일부터 가이드까지 하나로 설계" },
  { key: "hidden", title: "숨김 하드웨어", cheap: "레일·댐퍼가 그대로 드러남", opk: "천장 안 · 마감 뒤로 숨김" },
  { key: "damping", title: "감속 · 내구성", cheap: "댐퍼가 금방 고장, A/S 잦음", opk: "매일 여닫아도 끝에서 천천히 멈춤" },
  { key: "finish", title: "마감 품질", cheap: "분체 도장", opk: "프로파일 도장, mm 단위 간격" },
] as const;

/** 숫자 띠 — 가격이 아니라 하드웨어 사양만. 확인 전 값은 빠진다 */
export const techNumbers: { label: string; value: string; unit?: string; confirmed: boolean; source: string }[] = [
  { label: "설립", value: "1996", confirmed: true, source: "OPK 본사" },
  { label: "3연 상부 레일 폭", value: "150", unit: "mm", confirmed: true, source: "2025 카탈로그" },
  { label: "히든형 천장 홈 폭", value: "18", unit: "mm", confirmed: true, source: "히든형 제품 소개 2026" },
  { label: "문 사이 간격", value: "3", unit: "mm", confirmed: false, source: "카탈로그 확인 중" },
];

/** 대표 부품 5개 — 부품 공식 명칭(한국어) 확인 중 */
export const techParts: { icon: PartIcon; name: string; role: string }[] = [
  { icon: "rail", name: "상부 레일", role: "문짝의 무게를 받고, 롤러가 달리는 길입니다." },
  { icon: "roller", name: "행거·롤러", role: "문짝을 레일에 매달아 굴러가게 합니다." },
  { icon: "damper", name: "댐퍼", role: "문이 끝에 닿기 전에 속도를 줄입니다." },
  { icon: "linkage", name: "연동 장치", role: "한 짝을 밀면 나머지가 따라오게 잇습니다." },
  { icon: "guide", name: "하부 가이드", role: "바닥에서 문짝의 흔들림을 잡습니다." },
];

export const systemSpecs = [
  ["3연 상부 레일 폭", "150mm"],
  ["연동 방식", "2+1 / 3+0"],
  ["설치 방식", "천장 노출 · 천장 매립"],
] as const;

/** 히든형 숫자 (히든형 제품 소개 2026) */
export const hiddenNumbers = [
  { label: "천장 홈 폭", value: "18", unit: "mm" },
  { label: "천장과 문 최소 간격", value: "4", unit: "mm" },
  { label: "슬림 세로바", value: "17", unit: "mm" },
];

/** 도어별 감속 표 — 확인 전 행은 "확인 중"으로 둔다 */
export const dampingTable: { door: DoorKey; method: string | null; note?: string }[] = [
  { door: "two-panel-sliding", method: "양방향 감속" },
  { door: "bi-parting-sliding", method: "양방향 감속", note: "연동형 A21은 감속 없음" },
  { door: "folding", method: "댐핑 롤러", note: "센터형" },
  { door: "pivot", method: "닫힐 때 감속" },
  { door: "swing", method: "감속 없음 · 자석식 충돌 방지" },
  { door: "perfect-sliding", method: draft("양방향 감속") }, // 가데이터
  { door: "pocket", method: draft("닫힐 때 감속") },          // 가데이터
  { door: "hidden-hanger", method: draft("닫힐 때 감속") },   // 가데이터
];

/** 내구성 근거 — 확인 전에는 칸을 렌더링하지 않는다 */
export const durability: { label: string; value: string; unit?: string }[] = SHOW_DRAFT
  ? [{ label: "개폐 내구 시험", value: "100,000", unit: "회" }, { label: "롤러 1조 하중 시험", value: "80", unit: "kg" }] // 가데이터 · 시험 근거 없음
  : [];

/** 마감 간격 — opksliding.com Linkage door 상세 기준. 카탈로그 확인 후 "도어 공통" 여부 결정 */
export const gaps = { between: 3, top: 1, bottom: 3, side: 0, rail: 6, confirmed: false };

/** 프레임 색상 — 색 종류 확인 중. 사이트 사진은 검정 · 실버만 */
export const frameColors = [
  { name: "블랙", hex: "#1b1c1e" },
  { name: "실버", hex: "#c5c8cc" },
];
