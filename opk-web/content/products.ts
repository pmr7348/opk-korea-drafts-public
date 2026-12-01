export type DoorKind = "three" | "one" | "two" | "synchro" | "swing" | "pocket" | "folding" | "pivot";

export type Product = {
  slug: string;
  name: string;
  /** 영문 적용 방식 (OPK Perfect System 8 Applications 기준) */
  model: string;
  load: string;
  use: string;
  usage: ("현관 중문" | "방" | "파티션" | "드레스룸·주방")[];
  motion: "연동 슬라이딩" | "2연동 슬라이딩" | "양개" | "스윙" | "포켓" | "히든·행거" | "폴딩" | "피벗";
  door: DoorKind;
  main?: boolean;
  summary: string;
  features: [string, string, string];
  spec: { width: string; thickness: string; load: string; glass: string; damping: string };
  variants: { name: string; width: string; height: string; note?: string }[];
  confirmed: boolean;
  /** 동작 영상 — OPK VI 폴더 원본을 1280px · 20초로 압축. 파주 쇼룸 촬영본으로 교체 예정 */
  media?: { video: string; poster: string; source: string };
};

/** 2026-10 회의: 판매 시스템 8종 확정, 제품명 · 사양은 본사 · 국내 업체 미팅 후 확정 */
export const TBD = "확인 중";
const SPEC_TBD = { width: TBD, thickness: TBD, load: TBD, glass: TBD, damping: TBD };

export const products: Product[] = [
  {
    slug: "perfect-sliding",
    media: { video: "/media/sys-3-doors.mp4", poster: "/media/sys-3-doors.jpg", source: "VI그룹 영상/OPK/3연동 슬라이딩도어1.mp4" },
    name: "퍼펙트 슬라이딩 도어",
    model: "Perfect System · 3~6연동",
    load: TBD,
    use: "현관 중문 · 거실 파티션",
    usage: ["현관 중문", "파티션"],
    motion: "연동 슬라이딩",
    door: "three",
    main: true,
    summary: "3~6짝의 문이 함께 움직이는 연동 슬라이딩입니다. 숨김 하드웨어로 깔끔하게 마감합니다.", // D3: 감속 확인 전이라 "양방향 소프트클로징" 뺌
    features: ["3 · 4 · 5 · 6연동 구성", "레일 · 하드웨어가 보이지 않는 마감", "2+1 · 3+0 연동 방식"], // D3: 원래 3번째 "양방향 소프트클로징"(감속 확인 중)
    spec: SPEC_TBD,
    variants: [
      { name: "3연동", width: TBD, height: TBD },
      { name: "4연동", width: TBD, height: TBD },
      { name: "5 · 6연동", width: TBD, height: TBD },
    ],
    confirmed: false,
  },
  {
    slug: "2-doors",
    media: { video: "/media/sys-2-doors.mp4", poster: "/media/sys-2-doors.jpg", source: "VI그룹 영상/OPK/2연동 슬라이딩도어.mp4" },
    name: "2연동 슬라이딩 도어",
    model: "Perfect System · 2연동",
    load: TBD,
    use: "현관 · 방",
    usage: ["현관 중문", "방"],
    motion: "2연동 슬라이딩",
    door: "two",
    summary: "두 짝의 문이 함께 움직여, 좁은 벽에서도 넓게 열립니다.",
    features: ["두 짝이 함께 움직이는 연동", "좁은 벽체에도 설치", "양방향 소프트클로징"],
    spec: SPEC_TBD,
    variants: [{ name: "2연동", width: TBD, height: TBD }],
    confirmed: false,
  },
  {
    slug: "synchro",
    media: { video: "/media/sys-synchro.mp4", poster: "/media/sys-synchro.jpg", source: "VI그룹 영상/OPK/양개 슬라이딩도어.mp4" },
    name: "양개 슬라이딩 도어",
    model: "Biparting",
    load: TBD,
    use: "거실 · 주방 파티션",
    usage: ["파티션"],
    motion: "양개",
    door: "synchro",
    summary: "가운데에서 양쪽으로 함께 열려, 넓은 개구부를 시원하게 엽니다.",
    features: ["가운데에서 양쪽으로 함께 열림", "넓은 개구부에 적합", "거실 · 주방 파티션"],
    spec: SPEC_TBD,
    variants: [{ name: "양개", width: TBD, height: TBD }],
    confirmed: false,
  },
  {
    slug: "pocket",
    media: { video: "/media/sys-pocket-hidden.mp4", poster: "/media/sys-pocket-hidden.jpg", source: "VI그룹 영상/OPK/포켓도어1.mp4" },
    name: "포켓 도어",
    model: "Pocket",
    load: TBD,
    use: "드레스룸 · 팬트리 · 서재",
    usage: ["드레스룸·주방", "방"],
    motion: "포켓",
    door: "pocket",
    summary: "문이 벽 속으로 들어가 사라집니다. 문을 열어 둘 자리가 필요 없습니다.",
    features: ["벽 속으로 들어가는 문", "공간 활용도가 높음", "문 폭 630mm 이상"], // D3: 원래 3번째 "양방향 소프트클로징"(감속 확인 중)
    spec: SPEC_TBD,
    variants: [{ name: "목재 포켓", width: TBD, height: TBD }, { name: "유리 포켓", width: TBD, height: TBD }],
    confirmed: false,
  },
  {
    slug: "hanger-hidden",
    media: { video: "/media/sys-1-door.mp4", poster: "/media/sys-1-door.jpg", source: "VI그룹 영상/OPK/행거도어1.mp4" },
    name: "행거 도어(히든 도어)",
    model: "Ghost",
    load: TBD,
    use: "드레스룸 · 주방 · 다이닝",
    usage: ["드레스룸·주방", "방"],
    motion: "히든·행거",
    door: "one",
    summary: "위에서 매단 문이 레일과 하드웨어를 드러내지 않고 미끄러지듯 움직입니다.",
    features: ["상부 매달기 구조", "레일 · 하드웨어 노출 최소화", "바닥 레일 없음"],
    spec: SPEC_TBD,
    variants: [{ name: "행거", width: TBD, height: TBD }],
    confirmed: false,
  },
  {
    slug: "folding",
    name: "폴딩 도어",
    model: "Folding",
    load: TBD,
    use: "거실 · 베란다 · 다이닝",
    usage: ["파티션"],
    motion: "폴딩",
    door: "folding",
    summary: "문짝을 접어 한쪽으로 모아, 필요할 때 개구부를 크게 엽니다.",
    features: ["개구부 전체 개방", "한쪽 · 양쪽 접기", "대형 공간 파티션"],
    spec: SPEC_TBD,
    variants: [{ name: "폴딩", width: TBD, height: TBD }],
    confirmed: false,
  },
  {
    slug: "pivot",
    media: { video: "/media/sys-folding-pivot.mp4", poster: "/media/sys-folding-pivot.jpg", source: "VI그룹 영상/OPK/피벗도어(중앙).mp4" },
    name: "피벗 도어(중앙)",
    model: "Pivot",
    load: TBD,
    use: "현관 · 쇼룸 · 상업 공간",
    usage: ["현관 중문", "파티션"],
    motion: "피벗",
    door: "pivot",
    summary: "문 가운데 회전축을 중심으로 돌아 열리는, 존재감 있는 대형 문입니다.",
    features: ["중앙 회전축", "대형 단일 문짝", "디자인 포인트"],
    spec: SPEC_TBD,
    variants: [{ name: "중앙 피벗", width: TBD, height: TBD }],
    confirmed: false,
  },
  {
    slug: "swing",
    media: { video: "/media/sys-swing.mp4", poster: "/media/sys-swing.jpg", source: "VI그룹 영상/OPK/외여닫이 도어.mp4" },
    name: "여닫이 도어(스윙 도어)",
    model: "Hinged",
    load: TBD,
    use: "현관 · 방 · 주방",
    usage: ["현관 중문", "방"],
    motion: "스윙",
    door: "swing",
    summary: "일반 방문처럼 밀고 당겨 여닫는 방식입니다. 숨김 힌지로 문틀을 깔끔하게 마감합니다.",
    features: ["숨김 힌지", "편개 · 양개", "벽 마감과 맞춘 문틀"],
    spec: SPEC_TBD,
    variants: [{ name: "편개", width: TBD, height: TBD }, { name: "양개", width: TBD, height: TBD }],
    confirmed: false,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const mainProduct = products[0];
