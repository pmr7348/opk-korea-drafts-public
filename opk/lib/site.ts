/**
 * 사이트 공통 설정.
 * TODO(PM): 대표 전화·카카오 채널·상담 시간은 개설 후 실제 값으로 교체 (PRD 3.3 "문의 DB와 전화·카카오 채널 개설").
 */
export const site = {
  brand: "OPK KOREA",
  company: "커넥트 코리아", // 법인명 확정 (10/16)
  phone: "0000-0000", // [확인 중] 대표 전화 개설 전 자리 표시
  phoneHref: "tel:00000000",
  kakaoUrl: "#", // [확인 중] 카카오 채널 개설 전
  hours: "평일 09:00 – 18:00", // [확인 중] 상담 가능 시간
};

export type Locale = "ko" | "en" | "zh";
export const locales: { code: Locale; label: string }[] = [
  { code: "ko", label: "KO" },
  { code: "en", label: "EN" },
  { code: "zh", label: "ZH" },
];

/** 상단 메뉴 5개 (PRD 3.2) */
export const nav = [
  { key: "company", href: "/company" },
  { key: "products", href: "/products" },
  { key: "technology", href: "/technology" },
  { key: "resources", href: "/resources" },
  { key: "showroom", href: "/showroom" },
] as const;

/**
 * 사이트 제품 8개 (확정 10/16). 순서: 메인 → 슬라이딩 계열 → 그 외.
 * label = 대표님 3D 영상 이름표(대응은 [확인 중]).
 */
export type DoorType =
  | "stacking"
  | "overlap"
  | "synchro"
  | "pocket"
  | "hidden"
  | "folding"
  | "pivot"
  | "swing";

export const products: {
  slug: DoorType;
  label: string;
  main?: boolean;
}[] = [
  { slug: "stacking", label: "Stacking", main: true },
  { slug: "overlap", label: "Overlap" },
  { slug: "synchro", label: "Synchro" },
  { slug: "pocket", label: "Pocket" },
  { slug: "hidden", label: "Hidden" },
  { slug: "folding", label: "Folding" },
  { slug: "pivot", label: "Pivot" }, // 영상의 두 번째 "Folding" 자리로 추정 [확인 중]
  { slug: "swing", label: "Swing Door" },
];
