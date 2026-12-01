/**
 * OPK 코리아 사이트 데이터 — 기획 요약 v4 (10/22) 기준.
 * 「(가)」 = 대표님 확인 전 임시 값. 답을 받으면 이 파일의 값만 바꾸면 화면이 따라 바뀐다.
 * 이미지는 모두 임시 연출 이미지다. AI 연출 이미지를 새로 만들면 경로만 바꾼다.
 */

/* ───────── 공통 ───────── */

export const TAGLINE = "한 번 달면, 더는 신경 쓰지 않는 문"; // (가) 사이트 한 문장
export const TBA = ""; // (가) PH-038 — 준비 중 자료의 크기 등 빈 값 (화면에 표시하지 않음)

/**
 * 상담 조건 (가) — 본사 확인 전 임시 값. 「상담 전에 알아 두세요」 · 상담 신청 완료 문구가 함께 쓴다 (11/05 PM).
 * 확정되면 여기만 고친다. 화면에는 (가) 를 드러내지 않음
 */
export const consultTerms = {
  fee: "상담 무료", // (가) PH-010 — 11-19: 쇼룸 오픈 전이라 「쇼룸」 뺌
  // 11-18: OPK MASTER 앱(끝까지 책임)과 같은 기준 — 집 방문 실측만 유료, 시공하면 차감 (가)
  measure: "집 방문 실측 30,000원 (설치하면 그만큼 빼 드려요)", // (가) PH-011
  measureCancel: "방문 전날까지 취소하면 실측비를 전액 돌려드려요", // (가) PH-011
  reply: "영업일 1일 안에", // (가) PH-012
};

export const contact = {
  phone: null as string | null, // 필수 확정 PH-004
  kakao: null as string | null, // 채널 주소 확인 중
  email: null as string | null, // 필수 확정 PH-004
  hours: "평일 09:00~18:00", // (가) PH-007
  corp: "(주)오피케이코리아", // (가) PH-003 명함 기준
};

/** 상단 메뉴 — 소비자용 3개 + 엔터프라이즈 입구 + 상담 신청 (메뉴 이름은 가 값) */
export const nav: { label: string; href: string; children: { label: string; href: string; desc?: string }[] }[] = [
  {
    label: "도어",
    href: "/doors",
    children: [
      { label: "도어 전체 보기", href: "/doors", desc: "방식 / 공간 / 디자인 느낌으로 고르기" }, // 시안 a-2: /doors 는 오버뷰
      // 문 방식 8가지 전부 — 아래 methods 와 같은 순서
      { label: "퍼펙트 슬라이딩", href: "/doors/perfect-sliding" },
      { label: "2연동 슬라이딩", href: "/doors/two-panel-sliding" },
      { label: "양개 슬라이딩", href: "/doors/bi-parting-sliding" },
      { label: "포켓도어", href: "/doors/pocket" },
      { label: "행거도어", href: "/doors/hidden-hanger" },
      { label: "폴딩도어", href: "/doors/folding" },
      { label: "피벗도어", href: "/doors/pivot" },
      { label: "여닫이도어", href: "/doors/swing" },
    ],
  },
  {
    label: "브랜드",
    href: "/brand",
    children: [
      { label: "OPK 이야기", href: "/brand", desc: "1996년부터, 그리고 한국에서" },
      { label: "회사", href: "/brand/company" },
      { label: "끝까지 책임", href: "/brand/care" },
      { label: "OPK 소식", href: "/brand/news", desc: "전시 / 제품 / 설치 사례" }, // 11-16 엔터프라이즈에서 옮김
    ],
  },
  {
    label: "쇼룸",
    href: "/showroom",
    children: [
      { label: "파주 쇼룸", href: "/showroom", desc: "직접 열어 보고 고르는 곳" },
      { label: "상담 신청", href: "/showroom/consult" },
    ],
  },
];

/** 11-16: 상담 신청 — 탭 두 개(상담 신청 / 파트너 문의)를 한곳으로 */
export const consultTabs = [
  { label: "상담 신청", href: "/showroom/consult" },
  { label: "파트너 문의", href: "/enterprise/contact" },
];

export const enterpriseNav = [
  { label: "엔터프라이즈", href: "/enterprise" },
  { label: "파트너", href: "/enterprise/partners" },
  { label: "시스템 & 하드웨어", href: "/enterprise/system" },
  { label: "자료실", href: "/enterprise/resources" },
  { label: "OPK 마스터", href: "/enterprise/master" },
  { label: "파트너 문의", href: "/enterprise/contact" },
];

/* ───────── 문 방식 (11개, 가) ───────── */

export type SpecRow = [string, string];
export type Method = {
  slug: string;
  name: string; // (가) 소비자용 이름 — 확인 후 OPK만의 이름으로
  en: string; // 큰 영문 제목 (가)
  alias: string;
  how: string; // 여는 움직임 한 줄
  lead: string; // 방식 페이지 첫 문장
  nature: string[]; // 이 방식의 성질 (2~3줄)
  fits: string[]; // 어울리는 공간
  smooth: string; // 왜 부드러운지 한 줄
  media: { video: string; poster: string } | null;
  specs: SpecRow[]; // 엔터프라이즈 시스템 구성 표에서 사용
  pending?: boolean; // 추가 3개 — 본사 자료 수령 전
};

export const methods: Method[] = [
  {
    slug: "perfect-sliding",
    en: "Perfect Sliding",
    name: "퍼펙트 슬라이딩 도어",
    alias: "3연동 중문",
    how: "여러 짝이 한쪽으로 겹쳐 열려요",
    lead: "한 짝만 밀면 나머지 문짝이 따라와 한쪽으로 겹쳐요.",
    nature: ["문짝 여러 장을 한 줄로 달아 입구를 나눠요. 열면 한쪽으로 겹쳐 모여요."], // 11-19 03 #12: 첫 화면 · 체감과 겹치는 문장 뺌
    fits: ["거실", "현관", "드레스룸"],
    smooth: "폭 1.8m 이상인 거실 입구에 많이 달아요.",
    media: { video: "/media/sys-3-doors.mp4", poster: "/media/sys-3-doors.jpg" },
    specs: [["문 폭", "600mm 이상"], ["설치 방식", "천장 노출 / 천장 매립"], ["3연 상부 레일 폭", "150mm"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "two-panel-sliding",
    en: "Twin Sliding",
    name: "2연동 슬라이딩 도어",
    alias: "2연동 중문", // (가) PH-041 — 연동(2연 상부 레일)으로 정리. 미서기라면 이름을 바꿈
    how: "한 짝을 밀면 다른 짝이 따라 움직여요",
    lead: "한 짝만 밀면 다른 짝이 따라와 두 짝이 함께 열려요.",
    nature: ["현관이나 주방처럼 폭 1.2~2.8m인 입구에 많이 달아요."], // 11-19 03 #37: 체감 01 · 02와 같은 문장 뺌 (폭은 methodGuide size)
    fits: ["현관", "거실", "주방"],
    smooth: "세게 밀어도 양쪽 끝에서 속도를 줄여 천천히 멈춰요.",
    media: { video: "/media/sys-2-doors.mp4", poster: "/media/sys-2-doors.jpg" },
    specs: [["문짝 하중", "80kg 이하"], ["문 폭", "600mm 이상"], ["댐핑", "양방향"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "bi-parting-sliding",
    en: "Bi-Parting",
    name: "양개 슬라이딩 도어",
    alias: "양개 중문",
    how: "가운데에서 양쪽으로 함께 열려요",
    lead: "한쪽만 당겨도 양쪽 문이 가운데에서 함께 열려요.",
    nature: ["가운데에서 양쪽으로 같은 폭만큼 열려요.", "거실처럼 입구가 넓은 곳에 많이 달아요."],
    fits: ["거실", "방 사이"],
    smooth: "양쪽 문이 같은 속도로 움직이도록 맞물려 있어요.",
    media: { video: "/media/sys-synchro.mp4", poster: "/media/sys-synchro.jpg" },
    specs: [["문짝 하중", "80kg 이하"], ["문 폭", "600mm 이상"], ["댐핑", "양방향"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "pocket",
    en: "Pocket",
    name: "포켓도어",
    alias: "벽 속 미닫이",
    how: "문짝이 벽 안으로 들어가 숨어요",
    lead: "열면 문짝이 벽 속으로 들어가 보이지 않아요.",
    nature: ["열어 두면 문이 보이지 않아 두 공간이 하나처럼 이어져요.", "문이 열릴 자리가 필요 없어 좁은 곳에도 달 수 있어요. 벽 안에 문이 들어갈 자리를 만드는 공사가 함께 필요해요."],
    fits: ["방 사이", "드레스룸", "주방"],
    smooth: "벽 속으로 들어갈 때 끝에서 천천히 멈춰요.",
    media: { video: "/media/sys-pocket-hidden.mp4", poster: "/media/sys-pocket-hidden.jpg" },
    specs: [["문짝 하중", "80kg 이하"], ["문 폭", "630mm 이상"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "hidden-hanger",
    en: "Hidden Hanger",
    name: "행거도어",
    alias: "히든 도어",
    how: "천장에 매달려 움직여요. 바닥에 레일이 없어요",
    lead: "바닥에 레일이 없어요. 문은 천장에 매달려 움직여요.",
    nature: ["거실과 방 사이처럼 바닥을 그대로 이어 쓰고 싶은 곳에 달아요.", "움직이는 장치를 천장 안에 숨겨요. 천장 안에 레일을 넣는 공사가 함께 필요해요."],
    fits: ["거실", "방 사이"],
    smooth: "레일은 천장 안에 숨어 있어요. 문은 매달린 채 움직여요.",
    media: { video: "/media/sys-1-door.mp4", poster: "/media/sys-1-door.jpg" },
    specs: [["문짝 하중", "60kg 이하"], ["문 폭", "600mm 이상"], ["천장 홈 폭", "18mm"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "folding",
    en: "Folding",
    name: "폴딩도어",
    alias: "접이식 도어",
    how: "문이 접히면서 크게 열려요",
    lead: "문짝을 접어 한쪽으로 모으면 입구 폭 거의 전부가 열려요.",
    nature: ["다 열면 두 공간을 거의 한 공간처럼 쓸 수 있어요.", "닫으면 다시 두 공간으로 나뉘어요."],
    fits: ["거실", "드레스룸"],
    smooth: "접히는 마디마다 무게를 나눠 받아서 큰 문도 힘을 덜 들이고 접혀요.",
    media: { video: "/media/sys-folding-pivot.mp4", poster: "/media/sys-folding-pivot.jpg" },
    specs: [["문짝 하중", "40kg 이하"], ["문 높이", "2,600mm 이하"] /* (가) PH-047 · PH-076 B2C와 같은 보수값 */, ["문짝 폭", "400~800mm"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "pivot",
    en: "Pivot",
    name: "피벗도어",
    alias: "중앙 회전문",
    how: "문 가운데 축을 기준으로 돌아 열려요",
    lead: "문 가운데 축을 중심으로 돌아 열려요.",
    nature: ["큰 문 한 장이 가운데 축을 중심으로 돌아 열려요.", "입구가 넓고 천장이 높은 곳에 맞아요. 높이 3.0m까지 만들어요."],
    fits: ["현관", "거실"],
    smooth: "무게가 축에 실려 큰 문도 한 손으로 돌릴 수 있어요. 닫힐 때는 끝에서 천천히 멈춰요.",
    media: { video: "/media/sys-folding-pivot.mp4", poster: "/media/sys-folding-pivot.jpg" },
    specs: [["문짝 하중", "80kg 이하"], ["문 폭", "600~1,600mm"], ["댐핑", "닫힐 때"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "swing",
    en: "Swing",
    name: "여닫이도어",
    alias: "스윙 도어",
    how: "밀고 당겨서 여닫아요",
    lead: "밀거나 당겨서 여는 문이에요. 슬라이딩 문과 같은 프레임으로 만들어요.",
    nature: ["욕실이나 파우더룸 같은 작은 공간에 잘 맞아요."],
    fits: ["욕실", "방 사이", "드레스룸"],
    smooth: "닫으면 문틀에 꼭 맞게 닫혀요. 천천히 닫히게 하는 장치는 상담 때 함께 골라요.", // (가) PH-044 — 여닫이 감속 유무
    media: { video: "/media/sys-swing.mp4", poster: "/media/sys-swing.jpg" },
    specs: [["문짝 하중", "80kg 이하"], ["문 폭", "300mm 이상"], ["설치 방식", "문틀 설치"], ["유리 두께", "8~11mm"]],
  },
  ...[1, 2, 3].map(
    (n): Method => ({
      slug: `new-${n}`,
      name: `새 방식 ${n}`,
      en: "Coming soon",
      alias: "본사 자료 수령 후 공개",
      how: "본사에서 추가한 시스템입니다",
      lead: "",
      nature: [],
      fits: [],
      smooth: "",
      media: null,
      specs: [],
      pending: true,
    }),
  ),
];

export const liveMethods = methods.filter((m) => !m.pending);

/** 방식 페이지 첫 화면(스크롤로 문 열기) 배경 — 문 너머 공간이 보이는 컷 (임시 연출 이미지) */
// 방식 페이지 첫 화면 — 사진 속 실제 문틀(frame, 사진 기준 %)에 그린 문을 정확히 맞춰 얹고,
// 문틀 안은 다른 방 사진(beyond)으로 채운다 → 사진 속 문 대신 그린 문이 열리며 옆방이 보인다 (AI 연출, _assets/incoming/Door_AI_generated)
export type Stage = { src: string; pos?: string; frame?: { x0: number; y0: number; x1: number; y1: number }; beyond?: string };
export const stageImage: Record<string, Stage> = {
  "perfect-sliding": { src: "/media/doors/ds/room-perfect-sliding.jpg", frame: { x0: 43.5, y0: 10.5, x1: 83.5, y1: 86 }, beyond: "/media/doors/ds/beyond-kitchen.jpg" },
  "two-panel-sliding": { src: "/media/doors/ds/room-two-panel-sliding.jpg", frame: { x0: 52.8, y0: 13.5, x1: 88.6, y1: 85 }, beyond: "/media/doors/ds/beyond-bedroom.jpg" },
  "bi-parting-sliding": { src: "/media/doors/ds/room-bi-parting-sliding.jpg", frame: { x0: 55.5, y0: 16.5, x1: 89, y1: 78 }, beyond: "/media/doors/ds/beyond-dining.jpg" },
  pocket: { src: "/media/doors/ds/room-pocket.jpg", frame: { x0: 65.6, y0: 10, x1: 84.8, y1: 88.5 }, beyond: "/media/doors/ds/beyond-study.jpg" },
  "hidden-hanger": { src: "/media/doors/ds/room-hidden-hanger.jpg", frame: { x0: 54, y0: 19.5, x1: 78.3, y1: 88.5 }, beyond: "/media/doors/ds/beyond-living.jpg" },
  folding: { src: "/media/generated/folding-wide.webp", pos: "50% 50%" },
  pivot: { src: "/media/doors/ds/room-pivot.jpg", frame: { x0: 59.8, y0: 16.5, x1: 77.2, y1: 77.5 }, beyond: "/media/doors/ds/beyond-bedroom.jpg" },
  swing: { src: "/media/doors/ds/room-swing.jpg", frame: { x0: 54.8, y0: 8, x1: 75.3, y1: 90.5 }, beyond: "/media/doors/ds/beyond-kitchen.jpg" },
};
// /doors 목록 카드 사진 — 영상 장면 대신 그 방식의 문이 주인공인 사진 (AI 연출). 폴딩은 패널이 여러 장 이어진 문으로 대신
// 11-10: 문 8종 AI 제품 사진(같은 흰 벽 스튜디오, public/media/doors-ai — 원본 WXWork 「OPK 도어 8종류 AI 이미지」)
export const cardImage: Record<string, string> = {
  "perfect-sliding": "/media/doors-ai/three-panel-2.webp",
  "two-panel-sliding": "/media/doors-ai/two-panel.webp",
  "bi-parting-sliding": "/media/doors-ai/bi-parting.webp",
  pocket: "/media/doors-ai/pocket-1.webp",
  "hidden-hanger": "/media/doors-ai/hanger.webp",
  folding: "/media/doors-ai/folding-1.webp",
  pivot: "/media/doors-ai/pivot-0.webp",
  swing: "/media/doors-ai/swing-2.webp",
};
/** 카드에 올리면 바뀌는 같은 방식의 다른 AI 컷 — 컷이 2장 이상인 방식만 (2연동 · 양개 · 행거는 한 장뿐이라 그대로) */
export const cardHover: Record<string, string> = {
  "perfect-sliding": "/media/doors-ai/three-panel-1.webp",
  pocket: "/media/doors-ai/pocket-3.webp",
  folding: "/media/doors-ai/folding-2.webp",
  pivot: "/media/doors-ai/pivot-1.webp",
  swing: "/media/doors-ai/swing-1.webp",
};
/** 방식별 AI 제품 사진 전부 (상세 페이지 갤러리) */
// 11-26 a-2: 홈 「8 ways」 사례 사진판을 풍성하게 — 다솜님 AI 이미지 중 그 문 종류에 어울리는 사진을 뒤에 더함(public/media/mood/m-*.webp)
export const methodShots: Record<string, string[]> = {
  "perfect-sliding": ["/media/doors-ai/three-panel-2.webp", "/media/doors-ai/three-panel-1.webp", "/media/mood/m-perfect-sliding-1.webp", "/media/mood/m-perfect-sliding-2.webp", "/media/mood/m-perfect-sliding-3.webp", "/media/mood/m-perfect-sliding-4.webp", "/media/mood/m-perfect-sliding-5.webp", "/media/mood/m-perfect-sliding-6.webp", "/media/mood/m-perfect-sliding-7.webp", "/media/mood/m-perfect-sliding-8.webp", "/media/mood/m-perfect-sliding-9.webp"],
  "two-panel-sliding": ["/media/doors-ai/two-panel.webp", "/media/mood/m-two-panel-sliding-1.webp", "/media/mood/m-two-panel-sliding-2.webp", "/media/mood/m-two-panel-sliding-3.webp", "/media/mood/m-two-panel-sliding-4.webp", "/media/mood/m-two-panel-sliding-5.webp", "/media/mood/m-two-panel-sliding-6.webp", "/media/mood/m-two-panel-sliding-7.webp"],
  "bi-parting-sliding": ["/media/doors-ai/bi-parting.webp", "/media/mood/m-bi-parting-sliding-1.webp", "/media/mood/m-bi-parting-sliding-2.webp", "/media/mood/m-bi-parting-sliding-3.webp", "/media/mood/m-bi-parting-sliding-4.webp", "/media/mood/m-bi-parting-sliding-5.webp", "/media/mood/m-bi-parting-sliding-6.webp", "/media/mood/m-bi-parting-sliding-7.webp", "/media/mood/m-bi-parting-sliding-8.webp"],
  pocket: ["/media/doors-ai/pocket-1.webp", "/media/doors-ai/pocket-0.webp", "/media/doors-ai/pocket-2.webp", "/media/doors-ai/pocket-3.webp", "/media/doors-ai/pocket-4.webp", "/media/doors-ai/pocket-6.webp", "/media/mood/m-pocket-1.webp", "/media/mood/m-pocket-2.webp", "/media/mood/m-pocket-3.webp", "/media/mood/m-pocket-4.webp", "/media/mood/m-pocket-5.webp", "/media/mood/m-pocket-6.webp", "/media/mood/m-pocket-7.webp"],
  "hidden-hanger": ["/media/doors-ai/hanger.webp", "/media/mood/m-hidden-hanger-1.webp", "/media/mood/m-hidden-hanger-2.webp", "/media/mood/m-hidden-hanger-3.webp", "/media/mood/m-hidden-hanger-4.webp", "/media/mood/m-hidden-hanger-5.webp", "/media/mood/m-hidden-hanger-6.webp"],
  folding: ["/media/doors-ai/folding-1.webp", "/media/doors-ai/folding-2.webp", "/media/doors-ai/folding-3.webp", "/media/mood/m-folding-1.webp", "/media/mood/m-folding-2.webp", "/media/mood/m-folding-3.webp", "/media/mood/m-folding-4.webp", "/media/mood/m-folding-5.webp"],
  pivot: ["/media/doors-ai/pivot-0.webp", "/media/doors-ai/pivot-1.webp", "/media/doors-ai/pivot-3.webp", "/media/mood/m-pivot-1.webp", "/media/mood/m-pivot-2.webp", "/media/mood/m-pivot-3.webp", "/media/mood/m-pivot-4.webp", "/media/mood/m-pivot-5.webp", "/media/mood/m-pivot-6.webp"],
  swing: ["/media/doors-ai/swing-2.webp", "/media/doors-ai/swing-1.webp", "/media/mood/m-swing-1.webp", "/media/mood/m-swing-2.webp", "/media/mood/m-swing-3.webp", "/media/mood/m-swing-4.webp", "/media/mood/m-swing-5.webp", "/media/mood/m-swing-6.webp", "/media/mood/m-swing-7.webp", "/media/mood/m-swing-8.webp"],
};
/** Wide compositions for page banners; square cards keep their original imagery. */
export const bannerImage: Record<string, string> = {
  "perfect-sliding": "/media/generated/sliding-wide.webp",
  "two-panel-sliding": "/media/doors/stage-two-panel-sliding.jpg",
  "bi-parting-sliding": "/media/generated/biparting-wide.webp",
  pocket: "/media/doors/stage-pocket.jpg",
  "hidden-hanger": "/media/doors/stage-hidden-hanger.jpg",
  folding: "/media/generated/folding-wide.webp",
  pivot: "/media/generated/pivot-wide.webp",
  swing: "/media/generated/swing-wide.webp",
};
export const getMethod = (slug: string) => liveMethods.find((m) => m.slug === slug);

/**
 * /doors 「방식 이름이 낯설다면」(DoorFinder) 고르기 기준 (가) — 본사 확인 전 초안
 * swing: 문 앞에 여닫을(접힐) 자리가 필요 · wide: 입구를 크게 여는 방식 · rail: 바닥 레일이 있음
 * hide: 열어 두면 문이 안 보임 · side: 문 옆 벽에 문짝이 밀려갈(들어갈) 자리가 필요 · show: 문 자체가 공간의 첫인상 · pick: 이럴 때 맞아요 한 줄
 */
export type DoorFit = { swing: boolean; wide: boolean; rail: boolean; hide: boolean; side: boolean; show: boolean; pick: string };
export const doorFit: Record<string, DoorFit> = {
  "perfect-sliding": { swing: false, wide: true, rail: true, hide: false, side: true, show: false, pick: "넓은 거실 입구를 여러 짝으로 나누고 싶을 때" },
  "two-panel-sliding": { swing: false, wide: false, rail: true, hide: false, side: true, show: false, pick: "두 짝이 함께 밀리는 문으로 입구를 넓게 쓰고 싶을 때" },
  "bi-parting-sliding": { swing: false, wide: true, rail: true, hide: false, side: true, show: false, pick: "거실 입구를 가운데에서 양쪽으로 열고 싶을 때" },
  pocket: { swing: false, wide: false, rail: true, hide: true, side: true, show: false, pick: "문이 벽 속으로 숨어 자리를 차지하지 않았으면 할 때" },
  "hidden-hanger": { swing: false, wide: false, rail: false, hide: false, side: true, show: false, pick: "바닥에 레일과 문턱이 없었으면 할 때" },
  folding: { swing: true, wide: true, rail: true, hide: false, side: false, show: false, pick: "입구를 거의 다 열어 두 공간을 이어 쓰고 싶을 때" },
  pivot: { swing: true, wide: true, rail: false, hide: false, side: false, show: true, pick: "현관이나 넓은 거실에 큰 문 한 장을 달고 싶을 때" },
  swing: { swing: true, wide: false, rail: false, hide: false, side: false, show: false, pick: "욕실이나 파우더룸처럼 작은 공간에 문 하나를 달 때" },
};

/** 11-16: 방식 카드(홈 8 WAYS · /doors) 이름 아래 한 줄 — 영문 이름 대신 「이럴 때 맞아요(pick)」를 줄인 키워드.
 *  여는 움직임은 카드에 올리면 평면 그림으로 보이므로 글은 쓰임새(어디에 · 언제)만 */
export const methodKeyword: Record<string, string> = {
  "perfect-sliding": "여러 짝이 한쪽으로 겹쳐 열리는 문",
  "two-panel-sliding": "두 짝이 함께 밀리는 문",
  "bi-parting-sliding": "양쪽으로 갈라 열리는 문",
  pocket: "열면 벽 속으로 숨는 문",
  "hidden-hanger": "바닥 레일이 없는 문",
  folding: "입구를 거의 다 여는 문",
  pivot: "가운데 축으로 도는 큰 문",
  swing: "욕실 같은 작은 입구용 문",
};

/**
 * 방식 상세의 소비자 말 (11/02 엑셀 리서치 · 11/05 PM) — 숫자 · 부품 이름은 엔터프라이즈(specs)로, 여기는 써 보면 어떤지만.
 * aka: 한국에서 이렇게도 부르는 이름 · feel: 체감 세 줄 (k 작은 말머리 · v 큰 말 · s 풀이)
 */
/** g: 체감 그림 종류 (components/site/FeelIcon.tsx) */
export type FeelG = "push" | "both" | "split" | "stop" | "gather" | "hide" | "slim" | "steady" | "flat" | "hang" | "turn" | "frame";
export type Feel = { k: string; v: string; s: string; g: FeelG };
export const methodTalk: Record<string, { aka: string[]; feel: Feel[] }> = {
  "perfect-sliding": {
    aka: ["3연동 중문", "3짝 연동 슬라이딩"],
    feel: [
      { k: "여러 짝이어도", v: "한 짝만 밀어요", s: "나머지 문짝은 따로 밀지 않아도 따라와요. 넓은 입구가 한 번에 열려요.", g: "push" },
      { k: "열어 두면", v: "한쪽으로 모여요", s: "열면 문짝이 한쪽으로 겹쳐 모여요. 입구의 약 2/3가 열려요.", g: "gather" },
      { k: "끝에 닿을 때", v: "천천히 멈춰요", s: "세게 밀어도 끝에서 속도를 줄여 천천히 멈춰요.", g: "stop" },
    ],
  },
  "two-panel-sliding": {
    aka: ["2연동 중문", "2짝 연동 슬라이딩"],
    feel: [
      { k: "큰 유리문도", v: "가볍게", s: "바퀴가 문 무게를 받아서 무거운 유리문도 가볍게 밀려요.", g: "push" },
      { k: "한 짝만 밀어도", v: "두 짝이 함께", s: "한 짝을 밀면 다른 짝이 따라와 한쪽으로 겹쳐요.", g: "gather" },
      { k: "어느 방향이든", v: "끝에서 천천히 멈춰요", s: "양쪽 끝 모두 속도를 줄여 천천히 멈춰요.", g: "stop" },
    ],
  },
  "bi-parting-sliding": {
    aka: ["양개 중문", "양쪽 미닫이"],
    feel: [
      { k: "한쪽만 당겨도", v: "양쪽이 함께", s: "한쪽만 당겨도 다른 쪽 문이 같은 속도로 따라 열려요.", g: "split" },
      { k: "열면", v: "입구 가운데가 넓게", s: "문짝이 양옆 벽 앞으로 가서 입구가 거의 다 열려요.", g: "split" },
      { k: "끝에 닿을 때", v: "천천히 멈춰요", s: "양쪽 문 모두 끝에서 속도를 줄여 멈춰요.", g: "stop" },
    ],
  },
  pocket: {
    aka: ["매립형 슬라이딩", "벽 속 미닫이"],
    feel: [
      { k: "열어 두면", v: "문이 사라져요", s: "열어 두면 문짝이 벽 속에 들어가 보이지 않아요.", g: "hide" },
      { k: "좁은 곳에서도", v: "자리 차지 없이", s: "문이 열릴 자리가 따로 필요 없어요. 복도나 드레스룸처럼 좁은 곳에도 달 수 있어요.", g: "slim" },
      { k: "벽 안에서도", v: "곧게", s: "벽 속 레일을 따라 곧게 움직여요.", g: "steady" },
    ],
  },
  "hidden-hanger": {
    aka: ["히든 도어", "행거 슬라이딩"],
    feel: [
      { k: "바닥은", v: "문턱 없이", s: "바닥에 레일이 없어 로봇청소기도 그대로 지나가요. 대신 천장 안에 레일을 넣는 공사가 필요해요.", g: "flat" },
      { k: "보이는 건", v: "문뿐이에요", s: "레일을 천장 안에 숨겨서 위쪽에 보이는 장치가 없어요.", g: "hang" },
      { k: "매달린 채", v: "움직여요", s: "문이 천장 레일에 매달려 움직여요.", g: "push" },
    ],
  },
  folding: {
    aka: ["접이식 도어", "폴딩 중문"],
    feel: [
      { k: "활짝 열면", v: "입구 거의 전부", s: "다 접으면 문짝이 한쪽에 모여요. 접힌 문짝 두께만큼 빼고 입구가 열려요.", g: "gather" },
      { k: "접히는 마디마다", v: "가볍게", s: "접히는 마디마다 무게를 나눠 받아서 큰 문도 힘을 덜 들이고 접혀요.", g: "push" },
      { k: "닫으면 다시", v: "두 공간으로", s: "평소엔 닫아서 두 공간으로 쓰고, 필요할 때만 크게 열어요.", g: "split" },
    ],
  },
  pivot: {
    aka: ["중앙 회전문", "피벗 중문"],
    feel: [
      { k: "큰 문 한 장도", v: "한 손으로 돌아요", s: "무게가 가운데 축에 실려서 큰 문도 한 손으로 돌릴 수 있어요.", g: "turn" },
      { k: "닫힐 때", v: "천천히 멈춰요", s: "닫히는 끝에서 속도를 줄여 천천히 멈춰요.", g: "stop" },
      { k: "문 한 장으로", v: "폭 1.6m까지", s: "폭 1.6m, 높이 3.0m까지 한 장으로 만들 수 있어요.", g: "turn" },
    ],
  },
  swing: {
    aka: ["스윙 도어", "여닫이 중문"],
    feel: [
      { k: "집 안 다른 문과", v: "같은 프레임으로", s: "슬라이딩 문과 같은 프레임과 유리로 만들어요. 집 안 문 모양을 맞출 수 있어요.", g: "frame" },
      { k: "닫으면", v: "꼭 맞게", s: "문틀에 꼭 맞게 닫혀요. 천천히 닫히게 하는 장치는 상담 때 함께 골라요.", g: "stop" },
      { k: "작은 입구에도", v: "딱 맞게", s: "폭 0.7~1.0m 입구에 맞아요. 욕실이나 파우더룸에 많이 달아요.", g: "slim" },
    ],
  },
};

/** 유리별 안이 보이는 정도 (11/02 엑셀 「중문 유리」 · 다섯 칸) — n 없으면 디자인마다 다름 */
export const glassView: Record<string, { n?: number; t: string }> = {
  "투명 유리": { n: 5, t: "훤히 보여요" },
  "브론즈 유리": { n: 3, t: "은은하게 비쳐요" },
  "샤틴(불투명) 유리": { n: 2, t: "실루엣만 흐릿하게 보여요" },
  "플루트(물결) 유리": { n: 2, t: "형태만 흐릿하게 보여요" },
  "아트글라스": { t: "무늬마다 달라요" },
};

/**
 * 방식 상세 「다른 방식과 비교」 표 (11/05 PM) — 소비자 말로 짧게. 바닥 · 자리 판정은 doorFit 과 같은 값을 따른다
 * (rail → 바닥 레일, side · swing → 열 때 필요한 자리). 공사 · 바닥 세부는 본사 확인 전 (가)
 */
export type Compare = { look: string; room: string; floor: string; work: string };
export const methodCompare: Record<string, Compare> = {
  "perfect-sliding": { look: "여러 짝이 한쪽으로 겹침", room: "입구 안 약 1/3 (열린 문짝이 모이는 자리)" /* 11-19 14 #9: 크기를 함께 (methodGuide size.side) */, floor: "낮은 레일", work: "천장에 레일 고정 (천장 안에 숨길 수도 있어요)" } /* 14 #10: 「어디에 무엇을」 한 모양 */,
  "two-panel-sliding": { look: "두 짝이 함께 한쪽으로 겹침", room: "입구 안 약 1/2 (열린 문짝이 겹치는 자리)", floor: "낮은 레일", work: "천장에 레일 고정" },
  "bi-parting-sliding": { look: "가운데에서 양쪽으로", room: "양옆 벽 앞, 문짝 폭만큼씩", floor: "낮은 레일", work: "천장에 입구보다 넓은 레일 고정" },
  pocket: { look: "벽 속으로 사라짐", room: "벽 속 (문 폭만큼 빈 벽)", floor: "낮은 레일", work: "벽 속에 문이 들어갈 틀을 넣고 벽을 다시 마감" },
  "hidden-hanger": { look: "천장에 매달려 미끄러짐", room: "옆 벽 앞, 문짝 폭만큼", floor: "레일 없음", work: "천장 안에 레일을 넣는 공사" },
  folding: { look: "접히며 한쪽으로 모임", room: "문 앞 (접히며 방 쪽으로 나와요)", floor: "낮은 레일", work: "천장 / 바닥 레일" },
  pivot: { look: "가운데 축으로 돎", room: "문 앞뒤 (문 폭의 약 2/3)", floor: "레일 없음 / 축 고정 홈", work: "천장과 바닥에 축 고정" },
  swing: { look: "밀거나 당겨 엶", room: "여는 쪽 문 앞, 문 폭만큼", floor: "레일 없음", work: "문틀 고정 (있던 문틀을 떼면 더 걸려요)" },
};

/* ───────── 공간별 디자인 ───────── */

export const SPACES = ["거실", "방 사이", "드레스룸", "욕실", "현관", "주방"] as const;
export type Space = (typeof SPACES)[number];

/** 공간별 임시 연출 이미지 — 방식이 달라도 같은 사진이 반복될 수 있음 (AI 이미지 제작 후 교체) */
const spaceImages: Record<Space, { src: string; pos?: string }[]> = {
  거실: [{ src: "/media/generated/sliding-wide.webp", pos: "50% 60%" }, { src: "/media/generated/folding-wide.webp" }],
  "방 사이": [{ src: "/media/doors/pocket-2.jpg", pos: "50% 45%" }, { src: "/media/doors/pivot-1.jpg", pos: "50% 40%" }],
  드레스룸: [{ src: "/media/doors/hidden-hanger-3.jpg", pos: "50% 50%" }, { src: "/media/doors/hidden-hanger-4.jpg", pos: "50% 40%" }],
  욕실: [{ src: "/media/doors/space-bath.jpg", pos: "50% 45%" }],
  현관: [{ src: "/media/doors/pivot-1.jpg", pos: "50% 40%" }, { src: "/media/generated/gallery-wide.webp", pos: "50% 50%" }],
  주방: [{ src: "/media/home/space.jpg", pos: "50% 55%" }],
};

/** 방식별 디자인 사진 (d1~d4) — 그 방식의 문이 주인공인 사진. 폴딩은 아직 없어 공간별 사진을 쓴다 (AI 연출, _assets/incoming/Door_AI_generated) */
const methodImages: Record<string, { src: string; pos?: string }[]> = Object.fromEntries(
  ["perfect-sliding", "two-panel-sliding", "bi-parting-sliding", "pocket", "hidden-hanger", "pivot", "swing"].map((m) => [
    m,
    [1, 2, 3, 4].map((n) => ({ src: `/media/doors/${m}-${n}.jpg`, pos: "50% 50%" })),
  ]),
);

/** 디자인 이름 (가) — OPK만의 디자인 이름은 확정 전 */
const looks = [
  { name: "밀크 라인", en: "Milk Line", mood: "밀크 화이트 프레임에 투명 유리를 끼웠어요. 손잡이는 일자형이에요.", frame: "밀크 화이트", glass: "투명 유리", handle: "일자 손잡이", pattern: "간살 없음" },
  { name: "그레이 미스트", en: "Grey Mist", mood: "라이트 그레이 프레임에 샤틴 유리를 끼웠어요. 안이 흐릿하게만 보여요.", frame: "라이트 그레이", glass: "샤틴(불투명) 유리", handle: "매립 손잡이", pattern: "가로 간살 2개" },
  { name: "블랙 슬림", en: "Black Slim", mood: "블랙 프레임에 투명 유리를 끼우고 세로 간살 3개를 넣었어요.", frame: "블랙", glass: "투명 유리", handle: "일자 손잡이", pattern: "세로 간살 3개" },
  { name: "브론즈 리브", en: "Bronze Rib", mood: "다크 브라운 프레임에 브론즈 유리를 끼웠어요. 건너편이 갈색 톤으로 비쳐 보여요.", frame: "다크 브라운", glass: "브론즈 유리", handle: "일자 손잡이", pattern: "간살 없음" },
  { name: "샌드 플루트", en: "Sand Flute", mood: "샌드 베이지 프레임에 물결 유리를 끼웠어요. 손잡이 없이 프레임 옆 홈을 잡아 열어요.", frame: "샌드 베이지", glass: "플루트(물결) 유리", handle: "손잡이 없음", pattern: "간살 없음" },
  { name: "차콜 그리드", en: "Charcoal Grid", mood: "차콜 프레임에 투명 유리를 끼우고 격자 간살을 넣었어요.", frame: "차콜", glass: "투명 유리", handle: "일자 손잡이", pattern: "격자 간살" },
  { name: "아이보리 아트", en: "Ivory Art", mood: "아이보리 프레임에 무늬 유리(아트글라스)를 끼웠어요.", frame: "아이보리", glass: "아트글라스", handle: "매립 손잡이", pattern: "간살 없음" },
  { name: "실버 미니멀", en: "Silver Minimal", mood: "실버 프레임에 투명 유리를 끼웠어요. 손잡이 없이 프레임 옆 홈을 잡아 열어요.", frame: "실버", glass: "투명 유리", handle: "손잡이 없음", pattern: "간살 없음" },
];

export type Design = {
  slug: string;
  method: string;
  space: Space;
  name: string;
  en: string;
  mood: string;
  image: { src: string; pos?: string };
  base: { frame: string; glass: string; handle: string; pattern: string };
};

function buildDesigns(): Design[] {
  const out: Design[] = [];
  liveMethods.forEach((m, mi) => {
    const spaces: Space[] = [...m.fits, ...SPACES.filter((s) => !m.fits.includes(s))].slice(0, 4) as Space[];
    spaces.forEach((space, si) => {
      const look = looks[(mi * 3 + si) % looks.length];
      const imgs = spaceImages[space];
      const image = methodImages[m.slug]?.[si] ?? imgs[(mi + si) % imgs.length];
      out.push({
        slug: `d${si + 1}`,
        method: m.slug,
        space,
        name: `${look.name}`,
        en: look.en,
        mood: look.mood,
        image,
        base: { frame: look.frame, glass: look.glass, handle: look.handle, pattern: look.pattern },
      });
    });
  });
  return out;
}
export const designs = buildDesigns();
export const designsOf = (method: string) => designs.filter((d) => d.method === method);
/** 11-18 (gak 11-16): 디자인 카드 설명 줄 — 공간은 사진 위 배지, 방식은 탭 · 배지에 이미 있고, 색 · 유리(looks)는 확정 전 가안이라
 *  사진과 맞지 않아 노출하지 않음. 여러 방식이 섞인 목록(「전체」 탭 · 공간별 · 느낌별)에서만 방식 이름 한 줄 */
// 11-19 02 #9: 카드 아래 줄은 위 방식 카드와 같은 온전한 이름 (탭만 짧게)
export const designMethod = (d: Design) => getMethod(d.method)?.name ?? "";
export const getDesign = (method: string, slug: string) => designs.find((d) => d.method === method && d.slug === slug);

/**
 * 11-10: 디자인 느낌 5가지 (가) — /doors/designs 「디자인으로」 기준. 디자인 이름(looks)을 느낌으로 묶음.
 * 이름 · 묶음은 본사 디자인 확정 전 임시
 */
export const STYLES = [
  { key: "밝은 미니멀", en: "Light Minimal", desc: "밝은 프레임과 투명 유리를 써서 문이 눈에 덜 띄어요.", looks: ["밀크 라인", "실버 미니멀"] },
  { key: "블랙 라인", en: "Black Line", desc: "프레임은 검은색이나 차콜이에요. 유리에 간살을 넣어 가는 선이 보여요.", looks: ["블랙 슬림", "차콜 그리드"] },
  { key: "은은한 가림", en: "Soft Privacy", desc: "흐린 유리나 물결 유리를 써서 빛은 들고 안은 흐릿하게 보여요.", looks: ["그레이 미스트", "샌드 플루트"] },
  { key: "웜 톤", en: "Warm Tone", desc: "브론즈 유리와 다크 브라운 프레임을 써요. 유리 너머가 갈색 톤으로 보여요.", looks: ["브론즈 리브"] },
  { key: "아트 포인트", en: "Art Point", desc: "무늬를 넣은 유리(아트글라스)를 끼워요. 무늬에 따라 안이 비치는 정도가 달라요." /* (가) PH-053 */, looks: ["아이보리 아트"] },
] as const;
/** 11-18 (gak 11-16): 느낌 · 공간 시그니처 카드(/doors/designs) 이름 아래 한 줄 — 영문 이름 대신 「어떤 집에 · 무엇이 좋아지는지」 (방식 카드 methodKeyword 와 같은 결) */
export const styleKeyword: Record<string, string> = {
  // 11 #5: 「무엇으로 만드는지」 한 결로 (STYLES.looks 실제 구성)
  "밝은 미니멀": "흰색이나 실버 프레임에 투명 유리",
  "블랙 라인": "짙은 프레임에 간살",
  "은은한 가림": "흐린 유리나 물결 유리",
  "웜 톤": "브론즈 유리와 다크 브라운 프레임",
  "아트 포인트": "무늬 유리(아트글라스)",
};
export const spaceKeyword: Record<string, string> = {
  거실: "넓은 입구를 여닫는 문", // 11 #10
  "방 사이": "두 공간을 나눠 쓰는 문",
  드레스룸: "문 앞 자리에 맞춰 고르는 문", // 11-19 12 #17
  욕실: "습기에 강한 문",
  현관: "바깥 공기와 소리를 줄이는 문",
  주방: "요리할 때 닫는 문",
};
export const styleOf = (name: string) => STYLES.find((st) => (st.looks as readonly string[]).includes(name))?.key ?? STYLES[0].key;

/** 11-11: 느낌별 상세 페이지 주소 (/doors/styles/[slug]) */
export const STYLE_SLUG: Record<string, string> = { "밝은 미니멀": "light-minimal", "블랙 라인": "black-line", "은은한 가림": "soft-privacy", "웜 톤": "warm-tone", "아트 포인트": "art-point" };
export const getStyle = (slug: string) => STYLES.find((st) => STYLE_SLUG[st.key] === slug);

/**
 * 11-11: 공간별 상세 페이지 (/doors/spaces/[slug]) — 공간마다 소개 · 고를 때 볼 것 (가) PH-053
 */
export const SPACE_INFO: Record<string, { slug: string; en: string; lead: string; tips: { k: string; v: string }[] }> = {
  거실: { slug: "living", en: "Living Room", lead: "가장 오래 머무는 곳이에요. 입구가 넓다면 여러 짝으로 크게 여는 문이 어울려요.", tips: [{ k: "넓은 입구", v: "입구가 넓다면 퍼펙트 슬라이딩 도어나 양개 슬라이딩 도어를 보세요. 열었을 때 입구를 넓게 쓸 수 있어요." }, { k: "빛", v: "투명 유리나 물결 유리는 햇빛을 들이면서 공간만 나눠요." }, { k: "닫힘", v: "자주 여닫는 곳이에요. 슬라이딩 도어 3가지와 행거도어, 피벗도어는 끝에서 천천히 멈춰요." }] }, // 12 #6 #7 #24
  "방 사이": { slug: "between", en: "Between Rooms", lead: "방과 방, 방과 거실 사이예요. 열어 두면 두 방을 한 공간처럼 써요.", tips: [{ k: "자리", v: "포켓도어나 행거도어는 문 앞에 여닫을 자리가 없어도 돼요. 포켓도어는 벽 공사, 행거도어는 천장 공사가 따로 필요해요." /* (가) PH-046 */ }, { k: "가림", v: "흐린 유리나 물결 유리는 안이 흐릿하게만 보여요." }, { k: "소리", v: "여닫이도어는 닫으면 문틀에 꼭 맞아 소리가 덜 넘어가요." }] }, // 12 #21 #22 #24
  드레스룸: { slug: "dress", en: "Dressing Room", lead: "옷과 물건을 두는 곳이에요. 문 앞이 좁은지에 따라 맞는 방식이 달라요.", tips: [{ k: "좁은 자리", v: "문 앞이 좁다면 퍼펙트 슬라이딩 도어나 포켓도어를 보세요. 폴딩도어와 여닫이도어는 문 앞에 여닫을 자리가 있어야 해요." }, { k: "먼지", v: "바닥 레일이 낮고 홈이 얕아서 청소기로 한 번 훑으면 돼요." }, { k: "정리", v: "브론즈 유리나 흐린 유리를 쓰면 안이 덜 보여요." }] },
  욕실: { slug: "bath", en: "Bathroom", lead: "물과 습기가 있는 곳이에요. 문틀에 꼭 맞게 닫히는 여닫이도어를 달아요.", tips: [{ k: "문턱", v: "욕실 바닥 높이를 보고 문턱은 실측 때 함께 정해요." /* 12 #18 (가) PH-044 */ }, { k: "습기", v: "알루미늄 프레임이라 습기에 강하고 잘 녹슬지 않아요." }, { k: "가림", v: "샤틴 유리를 쓰면 안이 흐릿한 실루엣으로만 보여요. 밤에 불을 켜면 형태가 조금 비쳐요." }, { k: "손잡이", v: "젖은 손으로도 잡기 쉬운 일자 손잡이나 매립 손잡이가 좋아요." }] },
  현관: { slug: "entrance", en: "Entrance", lead: "집에 들어서면 처음 보이는 곳이에요. 현관과 거실 사이에 문을 하나 더 달아 바깥 공기와 소리를 줄여요.", tips: [{ k: "틈", v: "퍼펙트 슬라이딩 도어와 2연동 슬라이딩 도어는 문짝 사이에 털 막이를 넣어 틈을 줄여요." }, { k: "큰 문", v: "현관이 넓다면 큰 문 한 장으로 여는 피벗도어도 있어요. 문 앞뒤로 문 폭의 약 2/3만큼 비워 둬야 해요." /* (가) PH-042 */ }, { k: "동선", v: "신발장 위치와 현관 폭을 보고 여는 방향을 정해요." }] }, // 12 #19 #20
  주방: { slug: "kitchen", en: "Kitchen", lead: "냄새와 연기가 나는 곳이에요. 요리할 때 닫아 두면 냄새가 거실로 덜 퍼져요.", tips: [{ k: "냄새", v: "2연동 슬라이딩 도어는 문짝 사이에 털 막이가 있어 닫으면 냄새가 덜 퍼져요." }, { k: "열어 두기", v: "2연동 슬라이딩 도어는 열면 문짝이 한쪽으로 겹쳐 모이고, 포켓도어는 벽 속으로 들어가 자리를 덜 차지해요." }, { k: "청소", v: "OPK 문은 프레임이 가늘고 유리 면이 넓어 닦기 쉬워요." }] }, // 12 #23 #24
};
export const spaceBySlug = (slug: string) => (Object.entries(SPACE_INFO).find(([, v]) => v.slug === slug)?.[0] as Space | undefined);

/** 맞춤 옵션 — 종류는 본사 확인 중 (가) */
export const options: { key: "frame" | "glass" | "handle" | "pattern" | "smart"; label: string; items: { name: string; swatch?: string }[]; multi?: boolean }[] = [
  {
    key: "frame",
    label: "프레임 색",
    items: [
      { name: "밀크 화이트", swatch: "#efece6" },
      { name: "라이트 그레이", swatch: "#c9cbcb" },
      { name: "실버", swatch: "#b9bcc0" },
      { name: "샌드 베이지", swatch: "#cbb89c" },
      { name: "아이보리", swatch: "#e8e0cf" },
      { name: "다크 브라운", swatch: "#4a3729" },
      { name: "차콜", swatch: "#3a3b3d" },
      { name: "블랙", swatch: "#1b1c1e" },
    ],
  },
  { key: "glass", label: "유리", items: [{ name: "투명 유리" }, { name: "샤틴(불투명) 유리" }, { name: "브론즈 유리" }, { name: "플루트(물결) 유리" }, { name: "아트글라스" }] },
  { key: "handle", label: "손잡이", items: [{ name: "일자 손잡이" }, { name: "매립 손잡이" }, { name: "손잡이 없음" }] },
  { key: "pattern", label: "간살 / 패턴", items: [{ name: "간살 없음" }, { name: "가로 간살 2개" }, { name: "세로 간살 3개" }, { name: "격자 간살" }] },
  { key: "smart", label: "스마트 기능", multi: true, items: [{ name: "리모컨" }, { name: "앱으로 열고 닫기" } /* 04 #11: B2C에 IoT 대신 (가) PH-050 */, { name: "모션 센서" }] },
];

/* ───────── 브랜드 ───────── */

export const brandFacts = [
  { value: "1996", label: "설립", note: "문을 움직이는 부품 회사로 시작" },
  { value: "30년", label: "직접 만들어 온 시간", note: "연구부터 조립까지 한 공장에서" },
  { value: "파주", label: "쇼룸", note: "오픈 준비 중" },
];

/** 걸어온 길 — 11-16: OPK 공식 사이트(opksystems.com · opkeurope.com 연혁)와 맞춤 */
export const history = [
  { year: "1996", title: "부품 회사로 시작", desc: "1993년 창업자가 손으로 만든 첫 롤러로 국가 특허를 받았어요. 1996년 쓰촨 청두에 회사를 세웠어요." },
  { year: "2000", title: "생산 기지를 넓힘", desc: "문 부품 공장이 모인 광둥 중산 샤오란진으로 생산을 옮겨 규모를 키웠어요." },
  { year: "2009", title: "끝에서 천천히 멈추는 기술", desc: "모든 제품에 끝에서 천천히 멈추는 바퀴를 넣었어요." },
  { year: "2016", title: "20년, 그리고 전동", desc: "상표를 100여 개국에 등록했어요. 소리가 더 작은 제품과 전동 제품도 내놓았어요." },
  { year: "2017", title: "유럽 법인", desc: "독일에 OPK Europe을 세웠어요." },
  { year: "2026", title: "OPK 코리아", desc: "한국 법인을 세우고 OPK 파주 쇼룸을 준비하고 있어요." },
];

/** 비전 — 일정은 미확정, 「계획 예시」로만 쓴다 (v4 1장) */
export const vision = [
  { when: "지금", title: "파주 쇼룸 준비", desc: "OPK 문을 직접 열어 보고 고르는 쇼룸을 만들고 있어요." },
  { when: "2027년 (계획)", title: "OPK 코리아 런칭", desc: "우리 집 치수에 맞춰 만드는 OPK 중문을 한국에서 처음 선보여요." },
  { when: "내년 중반 (계획)", title: "본격 영업 / 파트너 확대", desc: "OPK 부품을 쓰는 브랜드, 협력업체와 함께 전국으로 넓혀 가요." },
  { when: "그다음", title: "더 많은 집에 OPK 문을", desc: "더 많은 집이 OPK 문을 오래 쓰도록 A/S까지 맡아요." },
];

/** 만드는 과정 — 사진은 본사 공장 실사 (public/media/factory, 원본 factory-1~6.jpg 에서 잘라 냄) */
export const manufacturing = [
  // 08 #4 #5: B2C 말로 · 같은 단계 이름 · 사진 대체 글
  { title: "설계", desc: "롤러와 레일, 끝에서 멈추는 장치가 서로 맞물리도록 함께 설계해요.", photo: "/media/factory/f-1.jpg", alt: "도면을 띄운 모니터 앞에서 일하는 설계실 직원들" },
  { title: "금형", desc: "부품을 찍어 내는 틀(금형)을 OPK가 만들어요. 틀을 고칠 때도 바깥 공장을 거치지 않아요.", photo: "/media/factory/f-2.jpg", alt: "작업대에서 금형을 다듬는 작업자들" },
  { title: "가공", desc: "알루미늄과 금속 부품을 기계로 깎아 치수를 맞춰요.", photo: "/media/factory/f-3.jpg", alt: "큰 프레스 기계 앞에서 일하는 작업자" },
  { title: "조립과 검사", desc: "롤러와 레일을 한 벌로 맞춰 조립하고, 공장에서 내보내기 전에 검사해요.", photo: "/media/factory/f-4.jpg", alt: "조립대에서 부품을 맞추는 작업자" },
];

/**
 * 「왜 이렇게 부드럽지?」 — 소비자 말로 푼 하드웨어 이야기. 홈 FAQ 가 0 · 2 · 3 번을 쓴다 (순서 유지).
 * g: 체감 그림 (FeelIcon). 5번 「튀지 않아요」는 11/02 리서치 · 본사 확인 전 (가)
 */
export const smoothIntro = "큰 유리문 한 짝은 생각보다 무거워요. OPK 시스템은 그 무게를 바퀴가 받게 해서 손으로 가볍게 밀리게 해요."; // (가) 무게 숫자는 쓰지 않음
/** w: 브랜드 「왜 부드럽지」 원리 그림 (BrandSections WhyIcon) — 속도 그래프 · 연동 평면도 · 천장 단면 · 힘 화살표 · 흔들림 그래프 */
export type WhyG = "speed" | "link" | "section" | "force" | "settle";
export const smoothStory: { q: string; a: string; photo: string; g: FeelG; w: WhyG }[] = [
  { q: "세게 밀어도 끝에서 속도가 줄어요", a: "닫히기 직전에 문 안에 숨은 장치가 문을 받아 천천히 세워요.", photo: "/media/generated/precision-detail.webp", g: "stop", w: "speed" },
  { q: "한 짝만 밀었는데 다 열려요", a: "한 짝을 밀면 나머지 문짝이 따라와요. 문짝끼리 서로 이어져 있어서예요.", photo: "/media/generated/sliding-wide.webp", g: "gather", w: "link" },
  { q: "행거도어는 바닥에 레일이 없어요", a: "행거도어는 천장에 매달려 움직여요. 바닥에 문턱이 없는 대신 천장 안에 레일을 넣는 공사가 필요해요.", photo: "/media/generated/gallery-wide.webp", g: "flat", w: "section" },
  { q: "무거운 유리문인데 가벼워요", a: "무게는 문을 싣는 바퀴가 받아요. 손으로는 미는 힘만 주면 돼요.", photo: "/media/generated/precision-detail.webp", g: "push", w: "force" },
  { q: "닫힐 때 덜 흔들려요", a: "문을 매단 장치가 닫히는 충격을 한 번 더 받아요.", photo: "/media/generated/precision-detail.webp", g: "steady", w: "settle" }, // (가)
];

/** 끝까지 책임 — A/S 기간은 숫자 없이 (확인 필요) */
export const careSteps = [
  { title: "쇼룸에서 직접 확인", desc: "달기 전에 실물을 열고 닫아 보고 골라요." },
  { title: "OPK 마스터가 설치", desc: "OPK 교육을 마친 시공 기사(OPK 마스터)가 설치해요." },
  { title: "문에 QR 하나", desc: "설치한 OPK 마스터와 문 구성 정보가 QR에 남아요. 문제가 생기면 QR을 찍어 바로 연락할 수 있어요." },
  { title: "장기 A/S", desc: "보증 기간이 지나도 OPK 코리아가 A/S를 맡아요." },
];

/** 보증 · A/S 조건 (가) — 본사 확인 전 임시 값. 끝까지 책임 페이지가 쓴다 (11/05 PM) */
export const careTerms = {
  warranty: "부품 5년 / 설치 2년 (설치한 날부터 무상)", // (가) PH-014
  after: "보증 기간이 지나면 부품비와 출장비만 받아요.", // (가) PH-014 · 출장비 금액은 PH-054
};

/** 문제가 생기면 — QR → 담당 마스터 → 방문 · 부품 교체 (가) */
export const careFlow = [
  { title: "문에 붙은 QR을 찍어요", desc: "설치한 OPK 마스터와 우리 집 문 구성이 바로 떠요. 모델명을 찾을 필요가 없어요." },
  { title: "담당 마스터가 연락드려요", desc: "증상을 남기면 그 문을 단 OPK 마스터가 먼저 연락드려요." },
  { title: "방문해 고치고, 부품은 바꿔 끼워요", desc: "바퀴 같은 움직이는 부품은 따로 바꿔 끼울 수 있게 만들었어요. 문 전체를 바꿀 필요가 없어요." }, // (가)
];

/** 끝까지 책임 FAQ (가) — 답은 본사 확인 전 */
export const careFaq = [
  { q: "바퀴가 닳으면 문 전체를 바꿔야 하나요?", a: "아니요. 바퀴 같은 움직이는 부품만 따로 바꿔 끼워요. 설치한 날부터 5년 안이면 부품값은 받지 않아요." }, // 09 #32 (가) PH-014
  { q: "보증 기간이 지나면 어떻게 되나요?", a: "보증 기간이 지나도 OPK 코리아가 A/S를 맡아요. 이때는 부품비와 출장비만 받아요." },
  { q: "이사를 가거나 집을 팔면요?", a: "QR 정보는 문에 남아 있어요. 새로 사는 분도 같은 QR로 A/S를 접수할 수 있어요." }, // 09 #30 — 무상 보증이 이어지는지는 (가) 확인 뒤
  { q: "설치 후 문이 조금 처지거나 뻑뻑해지면요?", a: "높이와 속도는 조절할 수 있어요. QR로 연락 주시면 방문해 다시 맞춰 드려요. 설치한 날부터 2년 안이면 무상이에요." }, // 09 #31 (가) PH-014
];

/* ───────── 쇼룸 ───────── */

export const showroom = {
  name: "OPK 파주 쇼룸",
  address: "경기 파주시 오도로 33", // (가) PH-005 필수 확정
  status: "오픈 준비 중",
  hours: "예약제 (요일과 시간은 오픈할 때 알려 드려요)", // (가) PH-006 — 오픈 전이라 시간은 표시하지 않음
  map: "https://map.naver.com/p/search/%EA%B2%BD%EA%B8%B0%20%ED%8C%8C%EC%A3%BC%EC%8B%9C%20%EC%98%A4%EB%8F%84%EB%A1%9C%2033",
  ceiling: "2,700mm",
  /** 방문 조건 (가) — 본사 확인 전 */
  terms: {
    duration: "약 1시간", // (가)
    doors: "방식 8가지 실물", // (가) 전시 구성 확인 필요
    transit: "경의중앙선 문산역에서 택시 약 10분", // (가) 주소 확정 후 다시 확인
    car: "자유로 문산 방면. 내비게이션에 ‘경기 파주시 오도로 33’을 입력해 주세요.", // (가)
    parking: "쇼룸 앞 무료 주차", // (가)
  },
  /** 쇼룸에 오면 — 방문 동선 4장면 (11/05 PM, 사진은 연출 · Codex 생성) */
  visit: [
    // 06 #36: gk 판과 같게 (「예상」 가격)
    { title: "도착하면", desc: "예약한 시간에 맞춰 담당자가 맞이해요.\n관심 있는 문과 공간을 먼저 여쭤봐요.", photo: "/media/generated/showroom-arrive.webp" },
    { title: "직접 열어 봐요", desc: "방식 8가지를 실제 크기로 나란히 세워 둬요. 한 짝씩 밀어 보며 열리는 폭과 닫히는 속도를 비교해 보세요.", photo: "/media/generated/showroom-try.webp" },
    { title: "만져 보고 골라요", desc: "유리와 프레임 색, 손잡이 샘플을\n직접 대 보고 골라요.", photo: "/media/generated/showroom-consult.webp" },
    { title: "우리 집에 맞춰요", desc: "가져온 사진과 치수로 방식과 크기를 정해요. 우리 집 기준 예상 가격도 알려 드려요.", photo: "/media/generated/history-showroom.webp" },
  ],
  /** 신청부터 설치까지 — who: 누가 · when: 언제 (가) */
  flow: [
    // 11-18: 단계 이름을 OPK MASTER 앱(끝까지 책임)과 맞춤 — 신청 → 확인 → 상담 → 실측 예약 → 견적 · 시공 → 완료 확인 · A/S (gak)
    { title: "신청", desc: "원하는 날짜와 관심 있는 문을 남겨 주세요. 가입하지 않아도 돼요.", who: "직접", when: "온라인 약 1분" },
    { title: "확인 연락", desc: "담당자가 연락드려요. 쇼룸 방문 날짜는 오픈 일정이 정해지면 함께 잡아요.", who: "OPK 담당자", when: "영업일 1일 안에" }, // 06 #23
    { title: "상담", desc: "쇼룸이나 집에서 방식과 디자인, 맞춤 옵션을 정해요. 예상 가격도 이때 알려 드려요.", who: "쇼룸 담당자, 집은 OPK 마스터", when: "쇼룸 약 1시간, 집 약 40분" }, // 06 #24 (가) PH-063 · PH-064
    { title: "실측 예약", desc: "담당자에게 희망 날짜 3개를 알려 주면 OPK 마스터가 집에 와서 재요. 실측비 30,000원은 설치하면 최종 금액에서 빼 드려요.", who: "OPK 마스터", when: "희망 날짜 중 하루" }, // 06 #25
    { title: "견적 / 시공", desc: "실제 치수와 사진, 금액 내역이 담긴 견적을 확인해요. 마음에 들면 설치 날짜를 정해요.", who: "OPK 마스터", when: "실측부터 2~3주쯤" }, // 06 #26 (가) PH-057
    { title: "완료 확인 / A/S", desc: "OPK 마스터가 보낸 설치 전후 사진을 보고 완료를 확인해요. 문제가 생기면 문에 붙은 QR로 연락해요.", who: "직접 확인, A/S는 OPK 마스터", when: "설치 후 7일 안에 확인" }, // (가) PH-066 — 7일이 지나면 어떻게 되는지는 확인 뒤
  ],
};

/** 11-18: 쇼룸 자주 묻는 질문 (가, gak) — 운영 요일 · 시간은 오픈에 맞춰 확정 */
export const showroomFaq = [
  { q: "쇼룸은 언제 열어요?", a: "지금은 오픈을 준비하고 있어요. 날짜가 정해지면 상담을 신청한 분께 먼저 문자로 알려 드려요. 그전에는 집 방문 실측을 받을 수 있어요." }, // 11-19 A (가) PH-051
  { q: "둘러보기만 해도 되나요?", a: "네. 구매나 계약을 권하지 않아요. 직접 열어 보고, 우리 집에 맞는지 가늠만 하고 가셔도 괜찮아요." },
  { q: "상담 비용이 있나요?", a: "쇼룸 상담은 무료예요. 집에 찾아가는 실측만 30,000원이고, 설치하면 최종 금액에서 빼 드려요. 방문 전날까지 취소하면 전액 돌려드려요." },
  { q: "예약 없이 가도 되나요?", a: "쇼룸은 예약제로 운영해요. 담당자가 한 팀씩 맞이해야 해서, 상담을 신청해 방문 날짜를 정한 뒤에 와 주세요." },
  { q: "아이나 반려동물과 함께 가도 되나요?", a: "네, 함께 오셔도 돼요. 문이 많은 공간이라 아이는 보호자와 함께 둘러봐 주세요." },
  { q: "예약 날짜를 바꾸거나 취소하려면요?", a: "연락받은 담당자에게 말씀해 주세요. 쇼룸 방문은 취소해도 비용이 없어요. 집 방문 실측은 방문 전날까지 취소하면 실측비를 전액 돌려드려요." },
  { q: "주말에도 운영하나요?", a: "운영 요일과 시간은 오픈할 때 정해요. 정해지면 이 페이지에 적어 둘게요." },
];

/* ───────── 엔터프라이즈 ───────── */

export const partnerWays = [
  { title: "문 브랜드", desc: "자체 브랜드로 문을 만들고, 안에는 OPK 시스템을 씁니다." },
  { title: "문 제작 공장", desc: "골조와 유리, 하드웨어, 손잡이를 OPK 시스템 규격으로 공급받아 제작합니다." },
  { title: "건설 / 설계", desc: "현장과 설계 프로젝트 규모에 맞춰 시스템 구성과 시공 방법을 함께 정합니다." },
  { title: "하드웨어 구매", desc: "OPK 하드웨어와 OPK DE를 OPK 코리아를 통해 공급받습니다." },
];

/** OPK를 쓰는 브랜드 — 노출 범위 · 동의 확인 전 (가). 이름 대신 자리만 */
export const partnerBrands = Array.from({ length: 6 }, (_, i) => ({ name: `파트너 ${i + 1}`, confirmed: false }));

export const systemParts = [
  { key: "frame", name: "골조", desc: "알루미늄 프로파일로 문짝을 만듭니다. 마감 8색 중에서 고릅니다." /* (가) PH-078 */, b2c: { name: "프레임", desc: "문의 뼈대예요. 색과 굵기를 골라요." } },
  { key: "glass", name: "유리", desc: "8~11mm 유리입니다. 투명, 샤틴, 브론즈, 모루, 플루트 중에서 고릅니다.", b2c: { name: "유리", desc: "안이 보이는 정도와 무늬를 골라요." } },
  { key: "hardware", name: "하드웨어", desc: "레일과 롤러, 댐핑 장치, 연동 장치가 문의 움직임을 만듭니다.", b2c: { name: "움직이는 장치", desc: "바퀴와 레일, 끝에서 문을 받아 세우는 장치예요." } }, // 07 #17
  { key: "handle", name: "손잡이", desc: "매립, 바, 손잡이 없음 중에서 고릅니다.", b2c: { name: "손잡이", desc: "일자 손잡이, 매립 손잡이, 손잡이 없는 문 중에서 골라요." } },
];

/** 자료실 — 방식 · 썸네일 · 메타(용량 · 언어 · 갱신일 · 재생 시간). 영상은 본사 작동 · 설치 영상(엑셀 셀 링크) — 한국 사용 허락 확인 전 (가) */
export type Resource = { cat: string; title: string; format: string; size: string; ready: boolean; method?: string; thumb: string; lang?: string; date?: string; dur?: string; url?: string };
export const resources: Resource[] = [
  // 11-11: OPK Europe 원본 카탈로그 (opkeurope.com 다운로드) — 바로 열림. 한국어판은 아래 「준비 중」
  { cat: "카탈로그", title: "OPK Europe 카탈로그 2026", format: "PDF", size: "원문", ready: true, thumb: "/media/ent/eu-build.webp", lang: "독일어 / 영어 / 프랑스어", url: "https://www.opkeurope.com/fileadmin/user_upload/Produkte/Kataloge_allgemein/2026/Katalog_2026/OPK_Katalog_2026_M%C3%A4rz_DE-UK-FR.pdf" },
  { cat: "카탈로그", title: "OPK Product Experience 2025", format: "PDF", size: "원문", ready: true, thumb: "/media/ent/eu-furn.webp", lang: "영어", url: "https://www.opkeurope.com/fileadmin/user_upload/AutoProdukte/Neue_Kataloge_Mai_2025/opk_Product_Experience_2025_Web_English.pdf" },
  { cat: "카탈로그", title: "OPK Perfect System 2026", format: "PDF", size: "원문", ready: true, thumb: "/media/ent/eu-perfect1.webp", lang: "영어 / 독일어", url: "https://www.opkeurope.com/fileadmin/user_upload/Produkte/Kataloge_allgemein/2026/perfect_Systems/opk_Perfect_System_2026_M%C3%A4rz_1_.pdf" },
  { cat: "카탈로그", title: "OPK Perfect E-Motion", format: "PDF", size: "원문", ready: true, thumb: "/media/ent/sys-new-min.webp", lang: "영어 / 독일어", url: "https://www.opkeurope.com/fileadmin/user_upload/Produkte/Kataloge_allgemein/2026/E-Motion/opk_Perfect_E-Motion.pdf" },
  { cat: "카탈로그", title: "OPK E-Space 전동 슬라이딩", format: "PDF", size: "원문", ready: true, thumb: "/media/ent/eu-espace-use.webp", lang: "영어 / 독일어", url: "https://www.opkeurope.com/fileadmin/user_upload/Produkte/Kataloge_allgemein/2026/E-Motion/opk_E-Space.pdf" },
  { cat: "카탈로그", title: "OPK Spaceship Q(방음 도어)", format: "PDF", size: "원문", ready: true, thumb: "/media/ent/eu-room.webp", lang: "독일어", url: "https://www.opkeurope.com/fileadmin/user_upload/AutoProdukte/opk-Spaceship_Q/Katalog_opk_Spaceship_Q.pdf" },
  { cat: "카탈로그", title: "샤워부스 시스템 카탈로그", format: "PDF", size: "원문", ready: true, thumb: "/media/ent/sys-cat3.webp", lang: "독일어", url: "https://www.opkeurope.com/fileadmin/user_upload/Produkte/Kataloge_allgemein/2026/Shower/Shower_System_Product_Catalogue_DE.pdf" },
  { cat: "카탈로그", title: "OPK 시스템 카탈로그 2026", format: "PDF", size: TBA, ready: false, thumb: "/media/generated/ent-kit.webp", lang: "한국어" },
  { cat: "카탈로그", title: "OPK DE 제품 소개", format: "PDF", size: TBA, ready: false, thumb: "/media/generated/history-origin.webp", lang: "한국어" },
  { cat: "규격", title: "레일 / 문짝 조합 규격표", format: "PDF", size: TBA, ready: false, thumb: "/media/generated/ent-builder.webp", lang: "한국어" },
  { cat: "도면", title: "방식별 단면 도면", format: "DWG / PDF", size: TBA, ready: false, thumb: "/media/generated/ent-builder.webp" },
  { cat: "시공 방법", title: "엇갈림 도어(퍼펙트 슬라이딩) 시공 가이드", format: "PDF", size: TBA, ready: false, method: "perfect-sliding", thumb: "/media/doors/perfect-sliding-1.jpg", lang: "한국어" },
  { cat: "시공 방법", title: "고스트 도어(행거도어) 천장 매립 시공 가이드", format: "PDF", size: TBA, ready: false, method: "hidden-hanger", thumb: "/media/doors/hidden-hanger-1.jpg", lang: "한국어" },
  { cat: "시공 방법", title: "양개 동기 도어(양개 슬라이딩) 설치 영상", format: "영상", size: TBA, ready: false, method: "bi-parting-sliding", thumb: "/media/doors/bi-parting-sliding-1.jpg", lang: "한국어 자막", dur: "6:47" },
  { cat: "시공 방법", title: "연동 도어(2연동 슬라이딩) 설치 영상", format: "영상", size: TBA, ready: false, method: "two-panel-sliding", thumb: "/media/doors/two-panel-sliding-2.jpg", lang: "한국어 자막", dur: "3:36" },
  { cat: "시공 방법", title: "엇갈림 도어(퍼펙트 슬라이딩) 설치 영상", format: "영상", size: TBA, ready: false, method: "perfect-sliding", thumb: "/media/doors/perfect-sliding-2.jpg", lang: "한국어 자막", dur: "5:53" },
  { cat: "시공 방법", title: "중심축 도어(피벗도어) 설치 영상", format: "영상", size: TBA, ready: false, method: "pivot", thumb: "/media/doors/pivot-1.jpg", lang: "영어 / 한국어 자막", dur: "3:38" },
  { cat: "시공 방법", title: "포켓 도어 설치 영상", format: "영상", size: TBA, ready: false, method: "pocket", thumb: "/media/doors/pocket-1.jpg", lang: "영어 / 한국어 자막", dur: "4:28" },
  { cat: "시공 방법", title: "폴딩 도어 설치 영상", format: "영상", size: TBA, ready: false, method: "folding", thumb: "/media/generated/folding-wide.webp", lang: "영어 / 한국어 자막", dur: "5:15" },
  { cat: "교육 자료", title: "알루미늄 / 유리 결합 영상", format: "영상", size: TBA, ready: false, thumb: "/media/factory/f-6.jpg", lang: "한국어 자막", dur: "2:26" },
  { cat: "교육 자료", title: "OPK 마스터 교육 안내서", format: "PDF", size: TBA, ready: false, thumb: "/media/generated/ent-master.webp", lang: "한국어" }, // 11-19: 교육 일정과 과정 소개 (실제 교육 자료는 파트너 전용),
];

export const sampleBoxes = [
  { name: "하드웨어 박스", desc: "롤러와 댐핑 장치, 레일 단면" },
  { name: "골조 박스", desc: "골조 8색 조각과 단면" },
  { name: "유리 박스", desc: "유리 5종 조각" },
]; // (가) PH-078 골조 8색 · 유리 5종

/* ───────── 엔터프라이즈 (B2B, 11/05 PM 재구성) — 값 중 (가) 는 본사 확인 전 ───────── */

/** 엔터프라이즈 상단 메뉴 (B2B 헤더) */
export const entMenu = [
  { label: "파트너", href: "/enterprise/partners", desc: "유형별 협력 / 받는 것 / 상생 원칙" },
  { label: "시스템 & 하드웨어", href: "/enterprise/system", desc: "시스템 구성 / 방식별 규격 / 하드웨어 / 샘플 박스" },
  { label: "자료실", href: "/enterprise/resources", desc: "카탈로그 / 규격표 / 도면 / 시공 가이드" },
  { label: "OPK 마스터", href: "/enterprise/master", desc: "시공 기사 교육 / 인증 / 현장 연결" },
];

/** OPK 코리아가 드리는 것 — 구체적인 약속 4 (11/05 PM 시안 반영) */
export const entValue = [
  { k: "발주처 하나", v: "골조와 유리, 하드웨어, 손잡이를 한곳에서 한 번에 받습니다.", ic: "one", proof: "발주 창구 1곳" },
  { k: "도면에 맞춘 구성", v: "도면과 현장 사진을 보고 맞는 방식과 조합을 제안합니다.", ic: "plan", proof: "도면 받고 약 3일 안에 제안" }, // (가) PH-067
  { k: "납품 때 시공 교육", v: "받은 시스템을 같은 품질로 달 수 있도록 설치를 교육합니다.", ic: "teach", proof: "첫 현장에서 함께 시공" },
  { k: "파트너 영업 보호", v: "파트너가 등록한 고객과 현장에는 등록일부터 2년 동안 직접 제안하지 않습니다. 권장 소비자가표를 드립니다.", ic: "guard", proof: "등록 고객 / 현장 2년 보호" }, // (가) PH-024 · PH-025
];

/** 어떤 일을 하시나요 — 역할로 고르는 입구 (홈) */
export const entRoles = [
  { title: "문 제작 공장", desc: "골조와 유리, 하드웨어를 받아 문을 만듭니다", href: "/enterprise/system", go: "시스템 & 하드웨어", img: "/media/factory/f-2.jpg", real: true },
  { title: "문 브랜드", desc: "OPK 시스템으로 만든 문을 자체 브랜드로 팝니다", href: "/enterprise/partners", go: "파트너", img: "/media/generated/showroom-consult.webp" },
  { title: "건설 / 설계", desc: "현장 단위로 맞는 문을 넣습니다", href: "/enterprise/system#combo", go: "조합 / 규격", img: "/media/generated/ent-builder.webp" },
  { title: "하드웨어 구매", desc: "OPK 하드웨어만 따로 삽니다", href: "/enterprise/system#hardware", go: "하드웨어 라인업", img: "/media/generated/history-origin.webp" },
  { title: "시공 기사 (OPK 마스터)", desc: "OPK 문을 시공하고 A/S까지 맡습니다", href: "/enterprise/master", go: "OPK 마스터", img: "/media/generated/ent-master.webp" },
];

/** 시스템이 문이 되기까지 — OPK → OPK 코리아 → 파트너 → 소비자 */
export const entChain = [
  { name: "OPK", role: "시스템 설계 / 생산", pass: "시스템", tag: "" },
  { name: "OPK 코리아", role: "국내 공급 / 자료 / 교육 / 쇼룸", pass: "시스템 / 자료 / 교육", tag: "저희" },
  { name: "파트너", role: "공장 제작 / 브랜드 판매 / 마스터 시공", pass: "완성된 문 / 시공 / A/S", tag: "귀사" },
  { name: "소비자", role: "상담 / 쇼룸에서 문을 고르는 고객", pass: "", tag: "" },
];


/** 파트너 유형별 — 누구 · 받는 것 · 시작 방법. type = 파트너 문의서 업체 유형(PARTNER_TYPES) */
export const entPartners = [
  { type: "문 브랜드", who: "자체 브랜드로 중문을 판매하는 회사", get: ["OPK 시스템 하드웨어 공급", "브랜드 / 디자인 협의", "카탈로그 / 판매 자료"], start: "샘플 박스로 품질 확인 → 사양 / 수량 상담" },
  { type: "문 제작 공장", who: "중문 / 실내문을 직접 만드는 공장", get: ["골조와 하드웨어 공급", "레일 / 문짝 조합 규격표", "가공 / 조립 가이드"], start: "도면 / 생산 규모를 남기면 규격 협의" },
  { type: "건설 / 설계", who: "공동주택 / 상업 공간 현장, 설계 사무소", get: ["현장 규모별 시스템 구성", "세대 수 기준 일정 / 물량 협의", "시공 방법 / 현장 지원"], start: "현장 개요 / 세대 수 / 납기를 남기면 제안" },
  { type: "하드웨어 구매", who: "레일 / 롤러 / 댐퍼 부품이 필요한 업체", get: ["OPK 하드웨어와 한국형 OPK DE 공급", "부품 코드 / 규격 자료", "하드웨어 샘플 박스"], start: "필요 부품 / 수량을 남기면 견적 / 공급 안내" },
];

/** 거래 절차 — 문의부터 납품까지 5단계 · 걸리는 때 (가) */
export const entProcess = [
  { title: "파트너 문의", desc: "업체 유형과 규모, 필요한 자료를 남깁니다.", when: "작성 약 3분", get: "담당자 연락 (영업일 1일 안)" },
  { title: "샘플 박스", desc: "사업자등록증을 확인한 뒤 샘플 박스와 카탈로그를 보내 드립니다. 첫 박스는 무료이고, 두 번째 박스부터 실비를 받습니다.", when: "확인 후 약 1주", get: "샘플 박스 / 카탈로그" }, // (가) PH-027
  { title: "도면 검토와 견적", desc: "도면과 물량을 보고 맞는 조합과 규격, 견적을 드립니다.", when: "도면 받고 약 3일", get: "조합 제안 / 견적서" }, // (가) PH-067
  { title: "계약", desc: "공급 형태와 최소 주문, 단가, 납기, A/S 범위를 정해 계약합니다.", when: "협의", get: "공급 계약서" },
  { title: "납품 / 시공 교육", desc: "시스템을 납품하고, 첫 현장에 맞춰 시공을 교육합니다.", when: "발주 확정일부터 출고까지 재고품 3영업일, 맞춤품 4주" /* (가) PH-033 */, get: "시스템 / 첫 현장 교육" },
];

/** 하드웨어 라인업 (가) — OPK DE 정의 · 공급 범위 확인 전 */
export const hwLineup = [
  { name: "OPK 하드웨어", tag: "표준", desc: "레일과 롤러, 댐핑 장치, 연동 장치로 이루어진 방식별 OPK 시스템의 기본 구동부입니다.", items: ["상부 레일 / 하부 가이드", "롤러 / 행거", "양방향 댐핑 / 연동 장치"] },
  { name: "OPK DE", tag: "한국형", desc: "한국 시장에 맞춰 따로 설계한 라인입니다. OPK 코리아가 국내에 공급합니다.", items: ["레일 (단면은 규격표)", "롤러 (지름은 규격표)", "댐핑 장치 (길이는 규격표)"] }, // (가) PH-079
];

/** OPK 마스터 (가) — 제도 세부 · 앱 · 주문 배정 방식은 본사 확인 전 */
export const masterInfo = {
  who: [
    { title: "개인사업자 시공 기사", desc: "사업자 인증 뒤 OPK 교육과 평가를 거쳐 주문을 받습니다." },
    { title: "시공 업체", desc: "소속 기사가 신청하면 업체가 승인하고, 기사마다 같은 교육과 평가를 거칩니다." },
  ],
  steps: [
    { title: "관심 등록", desc: "[관심 등록]을 누르면 시공 기사용 문의서가 열립니다.", need: "활동 지역, 시공 경력과 주력 문, 사업자 등록 여부" },
    { title: "사업자 인증 / 소속 승인", desc: "개인사업자는 사업자 인증, 업체 소속은 업체 승인을 받습니다.", need: "사업자등록증 또는 소속 업체 승인" },
    { title: "OPK 교육 / 평가", desc: "방식별 실측과 설치, 조정 교육을 받고 평가를 통과합니다.", need: "교육 참석과 평가 (매월 첫째 주, 1일 과정)" }, // (가) PH-028
    { title: "주문 받기 시작", desc: "앱이 나오면 활동 지역과 자격에 맞는 주문을 앱으로 받습니다. 출시 전에는 OPK 코리아 담당자가 현장을 연결합니다.", need: "OPK MASTER 앱 설치 (2027년 상반기 출시 예정)" }, // (가) PH-055 · 출시 전 현장 연결 방식 확인 필요 — 11-19 21 #19
  ],
  orders: [
    { t: "내 지역 주문만 알림", d: "활동 지역과 자격에 맞는 주문이 알림으로 옵니다." },
    { t: "먼저 수락하면 배정", d: "알림을 받은 OPK 마스터 가운데 먼저 수락한 사람이 맡습니다." },
    { t: "새 OPK 마스터에게도 기회", d: "새로 시작한 OPK 마스터에게도 주문을 나눕니다." },
    { t: "닫아도 불이익 없음", d: "일정이 맞지 않는 주문은 닫으면 됩니다." },
  ],
  promise: [
    { k: "직접 방문", v: "OPK 마스터가 직접 방문해 실측하고 설치합니다.", who: "실측부터 설치까지 한 사람" },
    { k: "과정 기록", v: "설치 과정을 사진으로 남기고 문에 QR을 붙입니다.", who: "고객이 QR로 기록 확인" },
    { k: "고객 확인", v: "설치가 끝나면 고객이 직접 확인하고 완료합니다.", who: "확인해야 완료 처리" },
    { k: "A/S 연결", v: "A/S를 신청하면 설치한 OPK 마스터에게 다시 연결됩니다.", who: "설치한 OPK 마스터가 다시 방문" },
  ],
  gets: [
    { k: "OPK 제품 / 설치 교육", v: "방식별 실측, 설치, 조정 교육" },
    { k: "시공 자료 / 영상", v: "설치 설명서와 방식별 설치 영상" },
    { k: "주문 관리 도구", v: "주문 알림과 수락, 기록을 앱 하나로 (2027년 상반기 출시 예정)" },
    { k: "브랜드 유니폼 / 소품", v: "현장에서 OPK 마스터임을 알리는 유니폼" },
  ],
};

/** B2B 자주 묻는 질문 (가) — 답은 본사 확인 전 */
export const entFaq = [
  { q: "최소 주문 수량이 있나요?", a: "문 브랜드는 연 300세트, 문 제작 공장은 월 50세트, 하드웨어 구매는 부품 코드별 1박스부터입니다. 건설 현장은 물량에 따라 정합니다." }, // (가) PH-020
  { q: "가격표를 받을 수 있나요?", a: "가격은 공급 형태와 물량, 지역에 따라 다릅니다. 사업자 확인 뒤 견적으로 안내드립니다." },
  { q: "납기는 얼마나 걸리나요?", a: "발주 확정일부터 출고까지 재고품은 3영업일, 맞춤품은 4주가 표준 납기입니다. 맞춤품은 크기와 유리를 현장에 맞춰 만드는 제품입니다. 현장 물량이 크면 일정을 함께 정합니다." }, // (가) PH-033
  { q: "샘플 박스는 무료인가요?", a: "사업자 확인 뒤 보내 드립니다. 샘플은 골조, 유리, 하드웨어 박스로 나뉘고, 첫 박스는 무료, 두 번째 박스부터 실비를 받습니다." },
  { q: "도면(CAD)을 받을 수 있나요?", a: "방식별 단면 도면을 준비하고 있습니다. 파트너 문의에 적어 주시면 먼저 보내 드립니다." },
];

/** 파트너가 받는 것 — 판매 · 시공 도구 (가) */
export const partnerKit = [
  { k: "카탈로그", v: "방식 / 디자인 / 맞춤 옵션을 담은 판매용 카탈로그" },
  { k: "고품질 이미지", v: "공간 / 디테일 연출 이미지 원본 (계약 파트너)" },
  { k: "시공 방법", v: "방식별 설치 설명서 / 설치 영상" },
  { k: "교육 자료", v: "제품 / 결합 / 조정 교육 자료와 현장 교육" },
  { k: "샘플", v: "하드웨어 / 골조 / 유리 샘플 박스" },
  { k: "소비자 사이트 연결", v: "OPK 사이트에서 상담한 고객을 지역 파트너에게 연결할 계획입니다" },
];

/** 부품별 선택지 — 11/02 엑셀 「중문 알루미늄 · 유리」. 실제 공급 목록은 본사 확인 (가) */
export const partOptions = {
  frame: [
    { group: "분체도장", note: "도료를 입혀 구운 마감, 4색", items: [{ n: "블랙", c: "#1b1c1e" }, { n: "화이트", c: "#f3f2ee" }, { n: "다크그레이", c: "#4a4c4f" }, { n: "아이보리", c: "#e8e0cf" }] },
    { group: "아노다이징", note: "알루미늄 표면에 산화 피막을 만든 마감, 4색", items: [{ n: "샴페인", c: "#c9b48d" }, { n: "실버", c: "#b9bcc0" }, { n: "브론즈", c: "#7a5f45" }, { n: "다크브론즈", c: "#4b3a2c" }] },
  ],
  glass: [
    { n: "투명", v: 5, c: "linear-gradient(135deg,#eef3f2,#dfe9e6)" },
    { n: "브론즈", v: 3, c: "linear-gradient(135deg,#b59a7b,#8e735a)" },
    { n: "샤틴", v: 2, c: "linear-gradient(135deg,#f1f1ef,#e3e3e0)" },
    { n: "모루", v: 2, c: "repeating-linear-gradient(90deg,#eef1f0 0 5px,#dfe5e3 5px 8px)" },
    { n: "플루트", v: 2, c: "repeating-linear-gradient(90deg,#f3f5f4 0 3px,#d9e0de 3px 5px)" },
  ],
  handle: [
    { n: "매립 손잡이", v: "문짝 안으로 파 넣어 튀어나오지 않음" },
    { n: "바 손잡이", v: "세로 바 손잡이" }, // (가) 바 길이 값 필요
    { n: "손잡이 없음", v: "프레임 세로대를 잡고 엶" },
  ],
};

/**
 * 레일 · 문짝 조합 — 코드: 숫자 = 움직이는 짝 수 · S 슬라이딩 · F 고정. 도식은 BrandSections/EntSections ComboIcon.
 * 문짝 폭 · 하중 · 레일 폭은 본사 카탈로그 확인 전 (가) — 화면엔 가 값, 장부 PH-030 · 031 · 073
 */
export const combos = [
  { code: "1S", draw: "s1", desc: "한 짝 슬라이딩", method: "고스트 도어(행거도어), 포켓 도어" },
  { code: "2S", draw: "s2", desc: "두 짝 연동", method: "연동 도어(2연동 슬라이딩)" },
  { code: "3S", draw: "s3", desc: "세 짝 연동", method: "엇갈림 도어(퍼펙트 슬라이딩)", hot: true },
  { code: "2S1F", draw: "s2f1", desc: "두 짝 연동 + 고정 한 짝", method: "엇갈림 도어", hot: true },
  { code: "4S", draw: "s4", desc: "네 짝 연동", method: "엇갈림 도어" },
  { code: "5S", draw: "s5", desc: "다섯 짝 (연동 세트 2개 조합)", method: "엇갈림 도어" }, // (가) PH-073,
  { code: "6S", draw: "s6", desc: "여섯 짝 (연동 세트 2개 조합)", method: "엇갈림 도어" }, // (가) PH-073,
  { code: "양개 2짝", draw: "bi", desc: "가운데에서 양쪽으로", method: "양개 동기 도어(양개 슬라이딩)" },
  { code: "폴딩 N짝", draw: "fold", desc: "접혀서 한쪽으로", method: "폴딩 도어" },
  { code: "피벗 1짝", draw: "pivot", desc: "가운데 축 회전", method: "중심축 도어(피벗)" },
  { code: "여닫이 1짝", draw: "swing", desc: "경첩으로 여닫음", method: "여닫이 도어" },
];

// 11-19 B2B 검수: 유형 이름을 사이트 전체 한 벌로 (카드 · 문의서 · 링크 ?type=). 예전 이름은 PartnerForm 이 새 이름으로 바꿔 받음
export const PARTNER_TYPES = ["문 브랜드", "문 제작 공장", "건설 / 설계", "하드웨어 구매", "시공 기사 (OPK 마스터)", "기타"] as const;
