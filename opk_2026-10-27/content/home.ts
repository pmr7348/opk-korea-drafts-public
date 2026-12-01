/**
 * 메인(풀페이지) 섹션 데이터.
 * 순서 = 회의 정리(10/21)의 홈 구성안:
 * 공간 속 완제품 문 → 공간별 문 → 8가지 방식 → 커스텀 → 시그니처 → OPK 하드웨어가 들어간 문 → 쇼룸 → 파트너 안내
 * 문구는 모두 초안(가데이터)이며, 링크는 하위 페이지가 생기면 연결한다.
 */

export type Media =
  | { type: "video"; src: string; poster: string }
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
  /** AI 연출 이미지면 "연출 이미지" 표기 (회의 정리 · 위험 대응) */
  staged?: boolean;
};

export const sections: HomeSection[] = [
  {
    key: "hero",
    nav: "OPK KOREA",
    brand: null,
    links: [
      { label: "도어", href: "/doors" },
      { label: "브랜드", href: "/brand" },
      { label: "쇼룸", href: "/showroom" },
    ],
    title: "한 번 달면,\n더는 신경 쓰지 않는 문",
    desc: "하이엔드 중문을, 우리 집에.\n모든 OPK 문은 맞춤으로 만들어집니다.",
    cta: { label: "도어 둘러보기", href: "/doors" },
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
    title: "같은 문도\n공간이 바뀌면 달라 보입니다",
    desc: "현관부터 주방, 드레스룸, 아이방까지\n공간에 어울리는 문을 모아 보세요.",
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
    desc: "한쪽으로 겹쳐 열리는 연동 중문부터 가운데로 도는 피벗 도어까지,\n여는 방식으로 먼저 골라 보세요.",
    cta: { label: "문 방식 보기", href: "/doors" },
    media: { type: "video", src: "/media/sys-3-doors.mp4", poster: "/media/sys-3-doors.jpg" },
  },
  {
    key: "custom",
    nav: "커스텀",
    brand: "CUSTOM",
    links: [
      { label: "프레임 색", href: "/doors/perfect-sliding/d1#customize" },
      { label: "유리", href: "/doors/perfect-sliding/d1#customize" },
      { label: "손잡이", href: "/doors/perfect-sliding/d1#customize" },
      { label: "스마트", href: "/doors/perfect-sliding/d1#customize" },
    ],
    title: "유리부터 손잡이까지\n원하는 대로 고르는 문",
    desc: "프레임 색과 두께, 간살 개수, 일자 손잡이 · 손잡이 없는 문까지\n레퍼런스를 보며 고를 수 있습니다.",
    cta: { label: "맞춤 옵션 보기", href: "/doors/perfect-sliding/d1#customize" },
    media: { type: "image", src: "/media/home/custom.jpg", position: "50% 50%" }, // 간살 · 손잡이가 보이는 검은 프레임 문 (AI 연출)
    staged: true,
  },
  {
    key: "signature",
    nav: "OPK 시그니처",
    brand: "SIGNATURE",
    links: [
      { label: "8mm 아트글라스", href: "/brand#smooth" },
      { label: "천장형 구조", href: "/brand#smooth" },
    ],
    title: "8mm 아트글라스로 완성한\nOPK 시그니처 도어",
    desc: "흔히 쓰는 5mm 유리 대신 8mm 아트글라스.\n바닥을 파지 않는 천장형 구조로 깔끔하게 마감합니다.",
    cta: { label: "왜 이렇게 부드럽지?", href: "/brand#smooth" },
    media: { type: "image", src: "/media/home/signature.jpg", position: "50% 50%" }, // 천장 매립 · 얇은 프레임 유리문 (AI 연출) — 원본 양옆 벽을 거울로 이어 와이드(1840×832)로 늘려 문 전체가 보이게
    staged: true,
  },
  {
    key: "inside",
    nav: "왜 부드럽지",
    brand: "SMOOTH",
    links: [
      { label: "왜 이렇게 부드럽지?", href: "/brand#smooth" },
      { label: "끝까지 책임", href: "/brand/care" },
    ],
    title: "왜 이렇게 부드럽지?\n답은 문 안에 있습니다",
    desc: "보이지 않는 곳에서 부드럽게 열리고 조용히 닫히도록.\nOPK 하드웨어가 들어간 문입니다.",
    cta: { label: "이야기 보기", href: "/brand#smooth" },
    media: { type: "video", src: "/media/de/perfect-europe.mp4", poster: "/media/generated/precision-detail.webp" },
  },
  {
    key: "showroom",
    nav: "쇼룸",
    brand: "SHOWROOM",
    links: [
      { label: "파주 쇼룸", href: "/showroom" },
      { label: "방문 · 상담 신청", href: "/showroom/consult" },
    ],
    title: "직접 열어 보고 고르세요\nOPK 쇼룸",
    desc: "파주 직영 쇼룸에서 문을 직접 열고 닫아 보세요.\n오픈 일정은 확정되면 안내드립니다.",
    cta: { label: "방문 · 상담 신청", href: "/showroom/consult" },
    media: { type: "video", src: "/media/sys-folding-pivot.mp4", poster: "/media/sys-folding-pivot.jpg" },
  },
  {
    key: "partners",
    nav: "엔터프라이즈",
    brand: "ENTERPRISE",
    links: [
      { label: "시스템 구성", href: "/enterprise/system" },
      { label: "자료실", href: "/enterprise/resources" },
      { label: "파트너 문의", href: "/enterprise/contact" },
    ],
    title: "공장 · 협력업체 · 시공 기사를 위한\n엔터프라이즈",
    desc: "시스템 구성 · 하드웨어 · 카탈로그 · 시공 자료를 받고\n파트너 문의를 남겨 주세요.",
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
  { title: "공간 연출", items: ["현관 중문", "거실 · 주방 분리", "드레스룸", "아이방", "서재", "상업 공간"] },
  { title: "커스텀", items: ["유리 · 아트글라스", "프레임 색 · 두께", "간살", "손잡이", "전동 · 센서 · IoT"] },
  { title: "쇼룸", items: ["쇼룸 안내", "방문 예약", "오시는 길"] },
  { title: "OPK", items: ["회사 소개", "OPK 하드웨어", "시공 사례"] },
  { title: "사업자 전용", b2b: true, items: ["사업자 회원 가입", "B2B 발주", "대리점 문의"] },
];
