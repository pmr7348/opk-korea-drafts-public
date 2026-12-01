/**
 * 메인(풀페이지) 섹션 데이터.
 * 순서 = 회의 정리(10/21)의 홈 구성안:
 * 공간 속 완제품 문 → 공간별 문 → 8가지 방식 → 커스텀 → 시그니처 → OPK 하드웨어가 들어간 문 → 쇼룸 → 파트너 안내
 * 문구는 모두 초안(가데이터)이며, 링크는 하위 페이지가 생기면 연결한다.
 */

export type Media =
  | { type: "video"; src: string; poster?: string }
  | { type: "image"; src: string; position?: string };

export type HomeSection = {
  key: string;
  /** 우측 인디케이터에 뜨는 이름 */
  nav: string;
  /** 섹션 상단 큰 워드마크. null 이면 OPK KOREA 로고 이미지 */
  brand: string | null;
  links: { label: string; href: string }[];
  title: string;
  desc: string;
  cta: { label: string; href: string };
  media: Media;
  /** AI 연출 이미지면 「AI 연출 이미지」 표기 (11-26 디자인 시스템 — 배지 문구 하나로 통일. 예전 회의 정리는 「연출 이미지」) */
  staged?: boolean;
  /** 11-19: 글 없이 영상만 보여 주는 장(맨 첫 화면 영상) */
  bare?: boolean;
};

export const sections: HomeSection[] = [
  // 11-19: 맨 첫 화면 — 흰색 문 영상(글 없이 영상만). 원본 OPK 흰색 문_2026_11_19.mp4
  {
    // 11-26 a-2: 맨 첫 장 — 원형 문 이미지 자리(다솜님이 이미지 주면 media.src 만 바꿈). 지금은 원형 창 파티션 연출 사진(AI)을 임시로
    key: "round",
    nav: "원형 문",
    brand: null,
    links: [],
    title: "",
    desc: "",
    cta: { label: "", href: "/doors" },
    media: { type: "image", src: "/media/home/round.webp", position: "50% 44%" }, // 11-27 다솜님 이미지 — 브론즈 원형 패턴 유리 파티션 너머 다이닝(세로 941×1672, 원형 패턴이 가운데 오게 44%)
    bare: true,
  },
  {
    key: "film",
    nav: "OPK 영상",
    brand: null,
    links: [],
    // 11-19: 영상 위 슬로건 — 영문 큰 줄 + 국문 한 줄 (버튼 없음)
    title: "Open slowly.\nClose softly.",
    desc: "끝에서 천천히 멈추는 문, OPK",
    cta: { label: "", href: "/doors" },
    media: { type: "video", src: "/media/video/home-white-door.mp4" },
    bare: true,
  },
  {
    key: "hero",
    nav: "첫 화면",
    brand: null,
    links: [
      { label: "도어", href: "/doors" },
      { label: "브랜드", href: "/brand" },
      { label: "쇼룸", href: "/showroom" },
    ],
    title: "한 번 달면,\n더는 신경 쓰지 않는 문",
    desc: "OPK 문은 우리 집 치수에 맞춰 만들어요.\n중문 종류 8가지 중에서 골라 보세요.",
    cta: { label: "문 방식 전체 보기", href: "/doors" },
    media: { type: "video", src: "/media/hero.mp4", poster: "/media/hero-poster.jpg" },
  },
  {
    key: "space",
    nav: "공간별 문",
    brand: "SPACE",
    links: [
      { label: "거실", href: "/doors/perfect-sliding" },
      { label: "방 사이", href: "/doors/pocket" },
      { label: "드레스룸", href: "/doors/folding" },
      { label: "욕실", href: "/doors/swing" },
    ],
    title: "공간마다\n어울리는 문이 달라요",
    desc: "현관부터 주방, 드레스룸, 아이방까지\n공간에 어울리는 문을 모아 봤어요.",
    cta: { label: "공간별 문 보기", href: "/doors" },
    media: { type: "image", src: "/media/home/space.jpg", position: "50% 50%" }, // 3연동 문 너머 주방 · 거실 (AI 연출, _assets/incoming/Door_AI_generated)
    staged: true,
  },
  {
    key: "ways",
    nav: "문 방식",
    brand: "DOORS",
    links: [
      { label: "슬라이딩", href: "/doors/perfect-sliding" },
      { label: "포켓", href: "/doors/pocket" },
      { label: "행거", href: "/doors/hidden-hanger" },
      { label: "피벗", href: "/doors/pivot" },
      { label: "여닫이", href: "/doors/swing" },
    ],
    title: "어떻게 열리면 좋을까요?\n여는 방식으로 고르는 문",
    desc: "한쪽으로 겹쳐 열리는 연동 중문부터 가운데로 도는 피벗 도어까지\n여는 방식으로 먼저 골라 보세요.",
    cta: { label: "문 방식 보기", href: "/doors" },
    media: { type: "video", src: "/media/sys-3-doors.mp4", poster: "/media/sys-3-doors.jpg" },
  },
  {
    key: "custom",
    nav: "맞춤 옵션",
    brand: "CUSTOM",
    links: [
      { label: "프레임 색", href: "/doors/perfect-sliding/d1#customize" },
      { label: "유리", href: "/doors/perfect-sliding/d1#customize" },
      { label: "손잡이", href: "/doors/perfect-sliding/d1#customize" },
      { label: "스마트", href: "/doors/perfect-sliding/d1#customize" },
    ],
    title: "프레임 색부터 손잡이까지\n직접 골라요",
    desc: "프레임 색 8가지, 유리 5가지, 손잡이 3가지 중에서 골라요.\n간살 개수도 정할 수 있어요.", // (가) PH-078
    cta: { label: "맞춤 옵션 예시 보기", href: "/doors/perfect-sliding/d1#customize" },
    media: { type: "image", src: "/media/home/custom.jpg", position: "50% 50%" }, // 간살 · 손잡이가 보이는 검은 프레임 문 (AI 연출)
    staged: true,
  },
  {
    key: "signature",
    nav: "유리와 레일",
    brand: "SIGNATURE",
    links: [
      { label: "8~11mm 유리", href: "/brand#system" },
      { label: "천장형 구조", href: "/brand#system" },
    ],
    title: "8~11mm 강화유리로\n만들어요", // (가) PH-045
    // 11-19 홈 디테일 검수 #3: 「바닥을 파지 않고」는 방식 5가지의 실제 공사(바닥 낮은 레일 · 홈)와 달라 고침. 바닥 레일 표현은 PH-074 답에 맞춤
    desc: "슬라이딩 도어는 천장 레일에 매달려 움직여요.\n바닥 레일은 낮게 깔고, 행거도어는 바닥 레일 없이 달아요.",
    cta: { label: "문 구성 보기", href: "/brand#system" },
    media: { type: "image", src: "/media/home/signature.jpg", position: "50% 50%" }, // 천장 매립 · 얇은 프레임 유리문 (AI 연출) — 원본 양옆 벽을 거울로 이어 와이드(1840×832)로 늘려 문 전체가 보이게
    staged: true,
  },
  {
    key: "inside",
    nav: "왜 부드럽지",
    brand: "SMOOTH",
    links: [
      { label: "왜 이렇게 부드럽지?", href: "/brand#system" },
      { label: "끝까지 책임", href: "/brand#care" },
    ],
    title: "왜 이렇게 부드럽지?\n답은 문 안에 있습니다",
    desc: "문 안에 숨은 롤러와 댐퍼가 끝에서 천천히 멈추게 해요.\nOPK 하드웨어가 들어간 문이에요.",
    cta: { label: "이야기 보기", href: "/brand#system" },
    media: { type: "video", src: "/media/de/perfect-europe.mp4", poster: "/media/generated/precision-detail.webp" },
  },
  {
    key: "showroom",
    nav: "쇼룸",
    brand: "SHOWROOM",
    links: [
      { label: "파주 쇼룸", href: "/showroom" },
      { label: "상담 신청", href: "/showroom/consult" },
    ],
    title: "직접 열어 보고 고르세요\nOPK 파주 쇼룸",
    desc: "OPK 파주 쇼룸은 오픈 준비 중이에요.\n상담을 신청하면 오픈 일정을 먼저 알려 드려요.",
    cta: { label: "상담 신청", href: "/showroom/consult" },
    media: { type: "video", src: "/media/sys-folding-pivot.mp4", poster: "/media/sys-folding-pivot.jpg" },
  },
  {
    key: "partners",
    nav: "엔터프라이즈",
    brand: "ENTERPRISE",
    links: [
      { label: "시스템 구성", href: "/enterprise#system" },
      { label: "자료실", href: "/enterprise/resources" },
      { label: "파트너 문의", href: "/enterprise/contact" },
    ],
    title: "공장 / 협력업체 / 시공 기사를 위한\n엔터프라이즈",
    desc: "시스템 구성과 하드웨어, 카탈로그, 시공 자료를 받고\n파트너 문의를 남겨 주세요.",
    cta: { label: "엔터프라이즈 보기", href: "/enterprise" },
    media: { type: "image", src: "/media/generated/design-studio.webp", position: "50% 50%" },
  },
];

/** 전체 메뉴 (아이콘 메뉴 · 섹션 링크로 여는 오버레이) */
export const menu: { title: string; b2b?: boolean; items: string[] }[] = [
  {
    title: "완제품 도어",
    items: [
      "퍼펙트 슬라이딩 도어",
      "2연동 슬라이딩 도어",
      "양개 슬라이딩 도어",
      "포켓 도어",
      "행거 도어",
      "폴딩 도어",
      "피벗 도어",
      "여닫이 도어",
    ],
  },
  { title: "공간 연출", items: ["현관 중문", "거실 / 주방 분리", "드레스룸", "아이방", "서재", "상업 공간"] },
  { title: "커스텀", items: ["유리 / 아트글라스", "프레임 색 / 두께", "간살", "손잡이", "전동 / 센서 / IoT"] },
  { title: "쇼룸", items: ["쇼룸 안내", "방문 예약", "오시는 길"] },
  { title: "OPK", items: ["회사 소개", "OPK 하드웨어", "시공 사례"] },
  { title: "사업자 전용", b2b: true, items: ["사업자 회원 가입", "B2B 발주", "대리점 문의"] },
];
