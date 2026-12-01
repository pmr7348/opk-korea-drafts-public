/**
 * OPK 코리아 사이트 데이터 — 기획 요약 v4 (10/22) 기준.
 * 「(가)」 = 대표님 확인 전 임시 값. 답을 받으면 이 파일의 값만 바꾸면 화면이 따라 바뀐다.
 * 이미지는 모두 임시 연출 이미지다. AI 연출 이미지를 새로 만들면 경로만 바꾼다.
 */

/* ───────── 공통 ───────── */

export const TAGLINE = "한 번 달면, 더는 신경 쓰지 않는 문"; // (가) 사이트 한 문장
export const TBA = "확인 중";

export const contact = {
  phone: null as string | null, // 확인 중
  kakao: null as string | null, // 채널 주소 확인 중
  email: null as string | null,
  hours: "평일 09:00 – 18:00", // (가)
  corp: "(주)오피케이코리아", // 명함 기준, 확인 필요
};

/** 상단 메뉴 — 소비자용 3개 + 엔터프라이즈 입구 + 상담 신청 (메뉴 이름은 가 값) */
export const nav: { label: string; href: string; children: { label: string; href: string; desc?: string }[] }[] = [
  {
    label: "도어",
    href: "/doors",
    children: [
      { label: "문 방식 전체", href: "/doors", desc: "여는 방식으로 먼저 고르기" },
      { label: "퍼펙트 슬라이딩", href: "/doors/perfect-sliding" },
      { label: "포켓도어", href: "/doors/pocket" },
      { label: "행거도어", href: "/doors/hidden-hanger" },
      { label: "피벗도어", href: "/doors/pivot" },
    ],
  },
  {
    label: "브랜드",
    href: "/brand",
    children: [
      { label: "OPK 이야기", href: "/brand", desc: "1996년부터, 그리고 한국에서" },
      { label: "회사", href: "/brand/company" },
      { label: "끝까지 책임", href: "/brand/care" },
    ],
  },
  {
    label: "쇼룸",
    href: "/showroom",
    children: [
      { label: "파주 쇼룸", href: "/showroom", desc: "직접 열어 보고 고르는 곳" },
      { label: "방문 · 상담 신청", href: "/showroom/consult" },
    ],
  },
];

export const enterpriseNav = [
  { label: "엔터프라이즈", href: "/enterprise" },
  { label: "자료실", href: "/enterprise/resources" },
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
    alias: "3~6연동 중문",
    how: "여러 짝이 한쪽으로 겹쳐 열립니다",
    lead: "한 짝만 밀면, 여러 짝이 하나처럼 한쪽으로 겹쳐 열립니다.",
    nature: ["넓은 거실 입구를 문 여러 짝으로 나누되, 열면 한쪽으로 깔끔하게 모입니다.", "한 짝을 밀면 나머지가 따라오니 힘이 거의 들지 않습니다."],
    fits: ["거실", "현관", "드레스룸"],
    smooth: "연동 장치가 문짝을 함께 끌고, 끝에서는 속도를 줄여 천천히 멈춥니다.",
    media: { video: "/media/sys-3-doors.mp4", poster: "/media/sys-3-doors.jpg" },
    specs: [["문 폭", "600mm 이상"], ["설치 방식", "천장 노출 · 천장 매립"], ["3연 상부 레일 폭", "150mm"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "two-panel-sliding",
    en: "Twin Sliding",
    name: "2연동 슬라이딩 도어",
    alias: "미서기 도어",
    how: "두 짝이 엇갈려 좌우로 움직입니다",
    lead: "두 짝이 엇갈려 움직이고, 양쪽 끝에서 천천히 멈춥니다.",
    nature: ["가장 익숙한 중문 방식을 더 조용하고 가볍게 다듬었습니다.", "좌우 어느 쪽으로도 열 수 있어 동선이 자유롭습니다."],
    fits: ["현관", "거실", "주방"],
    smooth: "양방향 감속으로, 세게 밀어도 끝에서 부드럽게 멈춥니다.",
    media: { video: "/media/sys-2-doors.mp4", poster: "/media/sys-2-doors.jpg" },
    specs: [["문짝 하중", "80kg 이하"], ["문 폭", "600mm 이상"], ["감속", "양방향 감속"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "bi-parting-sliding",
    en: "Bi-Parting",
    name: "양개 슬라이딩 도어",
    alias: "양개 중문",
    how: "가운데에서 양쪽으로 함께 열립니다",
    lead: "한쪽만 열어도, 가운데에서 양쪽이 함께 열립니다.",
    nature: ["대칭이 살아 있어 거실 입구가 한층 넓고 반듯해 보입니다.", "손님을 맞는 공간에 잘 어울립니다."],
    fits: ["거실", "방 사이"],
    smooth: "양쪽 문이 같은 속도로 움직이도록 맞물려 돌아갑니다.",
    media: { video: "/media/sys-synchro.mp4", poster: "/media/sys-synchro.jpg" },
    specs: [["문짝 하중", "80kg 이하"], ["문 폭", "600mm 이상"], ["감속", "양방향 감속"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "pocket",
    en: "Pocket",
    name: "포켓도어",
    alias: "벽 속 미닫이",
    how: "문짝이 벽 안으로 들어가 숨습니다",
    lead: "열면 문이 벽 안으로 사라집니다.",
    nature: ["열어 두면 문이 보이지 않아 두 공간이 하나처럼 이어집니다.", "문이 열릴 자리가 필요 없어 좁은 곳에서도 씁니다."],
    fits: ["방 사이", "드레스룸", "주방"],
    smooth: "벽 안에서도 레일과 롤러가 흔들림 없이 문을 잡아 줍니다.",
    media: { video: "/media/sys-pocket-hidden.mp4", poster: "/media/sys-pocket-hidden.jpg" },
    specs: [["문짝 하중", "80kg 이하"], ["문 폭", "630mm 이상"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "hidden-hanger",
    en: "Hidden Hanger",
    name: "행거도어",
    alias: "히든 도어",
    how: "천장에 매달려 움직이고, 레일이 보이지 않습니다",
    lead: "레일은 천장 안으로, 보이는 것은 문뿐입니다.",
    nature: ["바닥에 레일이 없어 문턱 없이 이어집니다.", "천장 안에 하드웨어를 숨겨 마감이 깔끔합니다."],
    fits: ["거실", "방 사이"],
    smooth: "천장 홈 18mm 안에 레일을 숨기고, 문은 매달린 채 미끄러집니다.",
    media: { video: "/media/sys-1-door.mp4", poster: "/media/sys-1-door.jpg" },
    specs: [["문짝 하중", "60kg 이하"], ["문 폭", "600mm 이상"], ["천장 홈 폭", "18mm"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "folding",
    en: "Folding",
    name: "폴딩도어",
    alias: "접이식 도어",
    how: "문이 접히면서 크게 열립니다",
    lead: "접히면서, 벽 하나가 통째로 열립니다.",
    nature: ["활짝 열면 벽이 사라진 듯 공간이 넓어집니다.", "닫으면 다시 두 공간으로 나뉩니다."],
    fits: ["거실", "드레스룸"],
    smooth: "접히는 마디마다 롤러가 무게를 나눠 가볍게 움직입니다.",
    media: { video: "/media/sys-folding-pivot.mp4", poster: "/media/sys-folding-pivot.jpg" },
    specs: [["문짝 하중", "40kg 이하"], ["문 높이", "3000mm 이하"], ["문짝 폭", "400~800mm"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "pivot",
    en: "Pivot",
    name: "피벗도어",
    alias: "중앙 회전문",
    how: "문 가운데 축을 기준으로 돌아 열립니다",
    lead: "가운데 축 하나로, 큰 문이 가볍게 돌아갑니다.",
    nature: ["큰 문 한 장이 천천히 돌아 열리는 모습 자체가 공간의 장면이 됩니다.", "넓은 입구와 높은 천장에 잘 어울립니다."],
    fits: ["현관", "거실"],
    smooth: "축에 무게가 모여, 큰 문도 손끝으로 돌아가고 닫힐 때 천천히 멈춥니다.",
    media: { video: "/media/sys-folding-pivot.mp4", poster: "/media/sys-folding-pivot.jpg" },
    specs: [["문짝 하중", "80kg 이하"], ["문 폭", "600~1600mm"], ["감속", "닫힐 때 감속"], ["유리 두께", "8~11mm"]],
  },
  {
    slug: "swing",
    en: "Swing",
    name: "여닫이도어",
    alias: "스윙 도어",
    how: "밀고 당겨서 여닫습니다",
    lead: "슬라이딩과 같은 프레임으로, 여닫이 문까지 맞춥니다.",
    nature: ["집 안의 다른 문과 같은 프레임 · 유리로 통일감을 줍니다.", "욕실 · 파우더룸 같은 작은 공간에 잘 맞습니다."],
    fits: ["욕실", "방 사이", "드레스룸"],
    smooth: "자석식 충돌 방지로 문이 세게 부딪히지 않습니다.",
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
export const cardImage: Record<string, string> = {
  "perfect-sliding": "/media/doors/perfect-sliding-1.jpg",
  "two-panel-sliding": "/media/doors/two-panel-sliding-2.jpg",
  "bi-parting-sliding": "/media/doors/bi-parting-sliding-1.jpg",
  pocket: "/media/doors/pocket-1.jpg",
  "hidden-hanger": "/media/doors/hidden-hanger-1.jpg",
  folding: "/media/generated/folding-wide.webp",
  pivot: "/media/doors/pivot-1.jpg",
  swing: "/media/doors/swing-1.jpg",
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
  { name: "밀크 라인", en: "Milk Line", mood: "밝은 밀크 톤에 가는 일자 프레임, 문과 벽이 하나로 이어지는 느낌", frame: "밀크 화이트", glass: "투명 유리", handle: "일자 손잡이", pattern: "간살 없음" },
  { name: "그레이 미스트", en: "Grey Mist", mood: "라이트 그레이 프레임과 안개처럼 흐린 유리로 은은하게 가리는 문", frame: "라이트 그레이", glass: "샤틴(불투명) 유리", handle: "매립 손잡이", pattern: "가로 간살 2개" },
  { name: "블랙 슬림", en: "Black Slim", mood: "얇은 블랙 프레임으로 공간에 선 하나를 긋는 문", frame: "블랙", glass: "투명 유리", handle: "일자 손잡이", pattern: "세로 간살 3개" },
  { name: "브론즈 리브", en: "Bronze Rib", mood: "브론즈 빛 유리에 세로 결이 살아 있는 차분한 문", frame: "다크 브라운", glass: "브론즈 유리", handle: "일자 손잡이", pattern: "간살 없음" },
  { name: "샌드 플루트", en: "Sand Flute", mood: "모래색 프레임과 물결 유리로 빛을 부드럽게 나누는 문", frame: "샌드 베이지", glass: "플루트(물결) 유리", handle: "손잡이 없음", pattern: "간살 없음" },
  { name: "차콜 그리드", en: "Charcoal Grid", mood: "차콜 프레임의 격자로 단단한 인상을 주는 문", frame: "차콜", glass: "투명 유리", handle: "일자 손잡이", pattern: "격자 간살" },
  { name: "아이보리 아트", en: "Ivory Art", mood: "8mm 아트글라스로 문 한 장을 작품처럼 쓰는 문", frame: "아이보리", glass: "8mm 아트글라스", handle: "매립 손잡이", pattern: "간살 없음" },
  { name: "실버 미니멀", en: "Silver Minimal", mood: "실버 프레임과 손잡이 없는 면으로 가장 단정하게", frame: "실버", glass: "투명 유리", handle: "손잡이 없음", pattern: "간살 없음" },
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
export const getDesign = (method: string, slug: string) => designs.find((d) => d.method === method && d.slug === slug);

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
  { key: "glass", label: "유리", items: [{ name: "투명 유리" }, { name: "샤틴(불투명) 유리" }, { name: "브론즈 유리" }, { name: "플루트(물결) 유리" }, { name: "8mm 아트글라스" }] },
  { key: "handle", label: "손잡이", items: [{ name: "일자 손잡이" }, { name: "매립 손잡이" }, { name: "손잡이 없음" }] },
  { key: "pattern", label: "간살 · 패턴", items: [{ name: "간살 없음" }, { name: "가로 간살 2개" }, { name: "세로 간살 3개" }, { name: "격자 간살" }] },
  { key: "smart", label: "스마트 기능", multi: true, items: [{ name: "리모컨" }, { name: "IoT(앱 연동)" }, { name: "모션 센서" }] },
];

/* ───────── 브랜드 ───────── */

export const brandFacts = [
  { value: "1996", label: "설립", note: "롤러 · 댐퍼 부품 회사로 시작" },
  { value: "30년", label: "직접 만들어 온 시간", note: "연구 · 금형 · 가공 · 조립" },
  { value: "파주", label: "한국 직영 쇼룸", note: "오픈 준비 중" },
];

/** 비전 — 일정은 미확정, 「계획 예시」로만 쓴다 (v4 1장) */
export const vision = [
  { when: "지금", title: "파주 직영 쇼룸 준비", desc: "OPK 시스템을 직접 열어 보고 고르는 공간을 만들고 있습니다." },
  { when: "내년 1월 (계획)", title: "OPK 코리아 런칭", desc: "맞춤 고급 중문 「OPK 시스템」을 한국 소비자에게 처음 선보입니다." },
  { when: "내년 중반 (계획)", title: "본격 영업 · 파트너 확대", desc: "OPK를 쓰는 브랜드 · 협력업체와 함께 전국으로 넓혀 갑니다." },
  { when: "그다음", title: "한국 대표 중문 브랜드", desc: "하이엔드 문을, 우리 집에. 오래 쓰는 문의 기준이 되겠습니다." },
];

export const manufacturing = [
  { title: "연구개발 · 설계", desc: "롤러 · 레일 · 댐퍼를 하나의 시스템으로 설계합니다.", photo: "/media/generated/design-studio.webp" },
  { title: "자체 금형", desc: "부품 금형을 직접 만들어 개발과 품질을 한곳에서 관리합니다.", photo: "/media/generated/mold-tooling.webp" },
  { title: "정밀 가공", desc: "알루미늄 · 금속 부품을 직접 가공해 치수를 맞춥니다.", photo: "/media/generated/precision-detail.webp" },
  { title: "조립 · 검수", desc: "시스템 단위로 조립하고 출고 전에 검수합니다.", photo: "/media/generated/quality-inspection.webp" },
];

/** 「왜 이렇게 부드럽지?」 — 소비자 말로 푼 하드웨어 이야기 */
export const smoothStory = [
  { q: "세게 밀어도 쾅 닫히지 않아요", a: "문이 끝에 닿기 전, 숨어 있는 댐퍼가 속도를 줄여 천천히 멈추게 합니다.", photo: "/media/generated/precision-detail.webp" },
  { q: "한 짝만 밀었는데 다 열려요", a: "연동 장치가 문짝을 서로 이어, 한 짝을 밀면 나머지가 함께 따라옵니다.", photo: "/media/generated/sliding-wide.webp" },
  { q: "바닥에 레일이 없어요", a: "레일과 롤러를 천장 안에 숨겨, 바닥은 문턱 없이 이어집니다. 천장 홈은 18mm면 충분합니다.", photo: "/media/generated/gallery-wide.webp" },
  { q: "무거운 유리문인데 가벼워요", a: "롤러가 문의 무게를 받아 레일 위를 구르기 때문에, 손에는 무게가 거의 전해지지 않습니다.", photo: "/media/generated/precision-detail.webp" },
];

/** 끝까지 책임 — A/S 기간은 숫자 없이 (확인 필요) */
export const careSteps = [
  { title: "쇼룸에서 직접 확인", desc: "달기 전에 실물로 열고 닫아 보고 고릅니다." },
  { title: "OPK 마스터가 설치", desc: "교육을 받은 OPK 마스터가 책임지고 설치합니다." },
  { title: "문에 QR 하나", desc: "설치한 기사와 구성 정보가 QR에 남습니다. 문제가 생기면 QR로 바로 연락합니다." },
  { title: "장기 A/S", desc: "달고 난 뒤에도 OPK 코리아가 끝까지 책임집니다." },
];

/* ───────── 쇼룸 ───────── */

export const showroom = {
  name: "OPK 파주 직영 쇼룸",
  address: "경기 파주시 오도로 33", // 기존 자료 기준, 확인 필요
  status: "오픈 준비 중",
  hours: "예약제 · 운영 시간 확인 중",
  map: "https://map.naver.com/p/search/%EA%B2%BD%EA%B8%B0%20%ED%8C%8C%EC%A3%BC%EC%8B%9C%20%EC%98%A4%EB%8F%84%EB%A1%9C%2033",
  ceiling: "2,700mm",
  see: [
    { title: "문 방식 실물", desc: "방식별 문을 나란히 열고 닫아 봅니다.", photo: "/media/doors/perfect-sliding-1.jpg" },
    { title: "부드러운 움직임", desc: "세게 밀어도 끝에서 천천히 멈추는 걸 직접 느껴 봅니다.", photo: "/media/doors/two-panel-sliding-2.jpg" },
    { title: "유리 · 프레임 샘플", desc: "색 · 유리 · 손잡이를 손으로 만져 보고 고릅니다.", photo: "/media/doors/swing-1.jpg" },
  ],
  flow: [
    { title: "신청", desc: "원하는 날짜와 관심 있는 문을 남겨 주세요." },
    { title: "확인 연락", desc: "담당자가 방문 일정을 확인해 연락드립니다." },
    { title: "쇼룸 상담", desc: "실물을 보며 공간 · 디자인 · 맞춤 옵션을 정합니다." },
    { title: "실측 · 설치", desc: "OPK 마스터가 실측하고 책임 시공합니다." },
  ],
};

/* ───────── 엔터프라이즈 ───────── */

export const partnerWays = [
  { title: "OPK를 쓰는 브랜드", desc: "자체 브랜드로 문을 만들고, 안에는 OPK 시스템을 씁니다. 여러 회사가 OPK 코리아와 함께하고 있습니다." },
  { title: "문 제작 공장", desc: "골조 · 유리 · 하드웨어 · 손잡이를 OPK 시스템 규격으로 공급받아 제작합니다." },
  { title: "건설사 · 시공사", desc: "현장 규모에 맞춰 시스템 구성과 시공 방법을 함께 정합니다." },
  { title: "하드웨어 구매", desc: "OPK 하드웨어 · OPK DE를 OPK 코리아를 통해 공급받습니다." },
];

/** OPK를 쓰는 브랜드 — 노출 범위 · 동의 확인 전 (가). 이름 대신 자리만 */
export const partnerBrands = Array.from({ length: 6 }, (_, i) => ({ name: `파트너 ${i + 1}`, confirmed: false }));

export const systemParts = [
  { key: "frame", name: "골조", desc: "문짝을 이루는 알루미늄 프로파일. 색 · 두께 · 간살을 고릅니다." },
  { key: "glass", name: "유리", desc: "8~11mm 유리. 투명 · 샤틴 · 브론즈 · 아트글라스." },
  { key: "hardware", name: "하드웨어", desc: "레일 · 롤러 · 댐퍼 · 연동 장치. 문의 움직임을 만듭니다." },
  { key: "handle", name: "손잡이", desc: "일자 · 매립 · 손잡이 없는 문까지." },
];

export const resources: { cat: string; title: string; format: string; size: string; ready: boolean }[] = [
  { cat: "카탈로그", title: "OPK 시스템 카탈로그 2026", format: "PDF", size: TBA, ready: false },
  { cat: "카탈로그", title: "OPK DE 제품 소개", format: "PDF", size: TBA, ready: false },
  { cat: "시공 방법", title: "퍼펙트 슬라이딩 도어 시공 가이드", format: "PDF", size: TBA, ready: false },
  { cat: "시공 방법", title: "행거도어 천장 매립 시공 가이드", format: "PDF", size: TBA, ready: false },
  { cat: "시공 방법", title: "3연동 · 4연동 설치 영상", format: "영상", size: TBA, ready: false },
  { cat: "교육 자료", title: "OPK 마스터 교육 자료", format: "PDF", size: TBA, ready: false },
  { cat: "규격", title: "레일 · 문짝 조합 규격표", format: "PDF", size: TBA, ready: false },
];

export const sampleBoxes = [
  { name: "하드웨어 박스", desc: "롤러 · 댐퍼 · 레일 단면 샘플" },
  { name: "골조 박스", desc: "프레임 색 · 단면 샘플" },
  { name: "유리 박스", desc: "유리 종류별 조각 샘플" },
];

export const PARTNER_TYPES = ["OPK를 쓰는 브랜드", "문 제작 공장", "인테리어 · 설계", "건설사 · 시공사", "하드웨어 구매", "시공 기사 (OPK 마스터)", "기타"] as const;
