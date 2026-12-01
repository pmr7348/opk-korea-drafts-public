import { draft } from "./draft";

/**
 * 홈 「왜 OPK인가」 — 일반 저가형 하드웨어와 OPK의 차이 4가지.
 * 기준: Docs/prd-01-home.md 8장 「왜 OPK인가 4항목」, Docs/opk-website-PRD-v2.md 「메뉴: 기술」.
 * 비교 원칙: 저가형은 업체 · 제품명 없이 "일반 저가형"으로만 부른다. 확인되지 않은 내구 횟수는 쓰지 않는다.
 * draft()로 감싼 값은 가데이터(Docs/draft-data-checklist.md).
 */
export type WhyItem = {
  key: string;
  name: string;
  /** 시공업체가 먼저 묻는 질문 */
  ask: string;
  before: string;
  after: string;
  /** 하드웨어 사양 칩 — 무엇이 다른지 부품 · 치수로 */
  specs: (string | null)[];
  stat: { value: string | null; unit?: string; label: string };
  href: string;
  /** 오른쪽 사진 — Unsplash 임시 컷(무료 라이선스), 실사 촬영본이 오면 교체 */
  image: { src: string; alt: string };
};

export const whyOpk: WhyItem[] = [
  {
    key: "system",
    name: "시스템 구성",
    ask: "문 안에 무엇이 들어가나요?",
    before: "레일 · 롤러 · 댐퍼를 따로 사서 현장에서 조합",
    after: "레일부터 하부 가이드까지 처음부터 하나로 설계",
    specs: ["상부 레일", "행거 · 롤러", "댐퍼", "연동 장치", "하부 가이드", "연동 2+1 · 3+0"],
    stat: { value: "150", unit: "mm", label: "3연 레일 폭" },
    href: "/technology#system",
    image: { src: "/media/why-system.jpg", alt: "검은 프레임 유리 슬라이딩 도어로 나뉜 실내" },
  },
  {
    key: "hidden",
    name: "숨김 하드웨어",
    ask: "왜 더 깔끔해 보이나요?",
    before: "레일 박스와 댐퍼가 문 위에 그대로 보임",
    after: "레일은 천장 안으로, 보이는 것은 문뿐",
    specs: ["천장 노출 · 천장 매립", "천장과 문 최소 간격 4mm", "슬림 세로바 17mm"],
    stat: { value: "18", unit: "mm", label: "히든형 천장 홈 폭" },
    href: "/technology#hidden",
    image: { src: "/media/why-hidden.jpg", alt: "레일 없이 유리문만 보이는 바다 쪽 슬라이딩 도어" },
  },
  {
    key: "damping",
    name: "댐핑 · 내구성",
    ask: "오래 써도 괜찮나요?",
    before: "댐퍼가 금방 고장 나 A/S가 잦음",
    after: "롤러 전문 회사의 감속 설계 · 끝에서 천천히 멈춤",
    specs: ["양쪽 감속(2연동 · 양개)", "감속 롤러(폴딩)", "90° 정지 · 닫힘 감속(피벗)"],
    stat: { value: "1996", label: "롤러 회사로 시작" },
    href: "/technology#damping",
    image: { src: "/media/why-damping.jpg", alt: "조용한 실내의 알루미늄 프레임 유리 슬라이딩 도어" },
  },
  {
    key: "finish",
    name: "마감 품질",
    ask: "만져 보면 무엇이 다른가요?",
    before: "분체 도장 · 간격은 현장에서 맞춤",
    after: "프로파일 도장 · mm 단위로 맞춘 간격",
    specs: [draft("상부 1mm"), draft("바닥 3mm"), draft("레일 간격 6mm")], // 가데이터 · 공식 사이트 수치, 카탈로그 확인 전
    stat: { value: draft("3"), unit: "mm", label: "문 사이 간격" },   // 가데이터 · 카탈로그 확인 전
    href: "/technology#finish",
    image: { src: "/media/why-finish.jpg", alt: "금속 프레임으로 정밀하게 마감된 개구부" },
  },
];
