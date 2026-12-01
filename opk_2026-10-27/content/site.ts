/**
 * OPK 코리아 사이트 데이터 — 기획 요약 v4 (10/22) 기준.
 * 「(가)」 = 대표님 확인 전 임시 값. 답을 받으면 이 파일의 값만 바꾸면 화면이 따라 바뀐다.
 * 이미지는 모두 임시 연출 이미지다. AI 연출 이미지를 새로 만들면 경로만 바꾼다.
 */

/* ───────── 공통 ───────── */

export const TAGLINE = "한 번 달면, 더는 신경 쓰지 않는 문"; // (가) 사이트 한 문장
export const TBA = "확인 중";

/**
 * 상담 조건 (가) — 본사 확인 전 임시 값. 「상담 전에 알아 두세요」 · 상담 신청 완료 문구가 함께 쓴다 (11/05 PM).
 * 확정되면 여기만 고친다. 화면에는 (가) 를 드러내지 않음
 */
export const consultTerms = {
  fee: "상담 · 실측 비용 없음", // (가) 무료 여부 확인 필요
  reply: "영업일 1일 안에", // (가) 회신 시간 확인 필요
};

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
      { label: "쇼룸 방문 · 상담 신청", href: "/showroom/consult" },
    ],
  },
];

export const enterpriseNav = [
  { label: "엔터프라이즈", href: "/enterprise" },
  { label: "파트너", href: "/enterprise/partners" },
  { label: "시스템 & 하드웨어", href: "/enterprise/system" },
  { label: "자료실", href: "/enterprise/resources" },
  { label: "OPK 마스터", href: "/enterprise/master" },
  { label: "파트너 문의", href: "/enterprise/contact" },
];
/** 엔터프라이즈 상단 메뉴 (B2B 헤더) */
export const entMenu = [
  { label: "파트너", href: "/enterprise/partners", desc: "유형별 협력 · 받는 것 · 상생 원칙" },
  { label: "시스템 & 하드웨어", href: "/enterprise/system", desc: "시스템 구성 · 방식별 규격 · 하드웨어 · 샘플 박스" },
  { label: "자료실", href: "/enterprise/resources", desc: "카탈로그 · 규격표 · 도면 · 시공 가이드" },
  { label: "OPK 마스터", href: "/enterprise/master", desc: "시공 기사 교육 · 인증 · 현장 연결" },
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
/**
 * 방식 상세의 소비자 말 (11/02 엑셀 리서치 · 11/05 PM) — 숫자 · 부품 이름은 엔터프라이즈(specs)로, 여기는 써 보면 어떤지만.
 * aka: 한국에서 이렇게도 부르는 이름 · feel: 체감 세 줄 (k 작은 말머리 · v 큰 말 · s 풀이)
 */
/** g: 체감 그림 종류 (components/site/FeelIcon.tsx) */
export type FeelG = "push" | "both" | "split" | "stop" | "gather" | "hide" | "slim" | "steady" | "flat" | "hang" | "turn" | "frame"
  | "linked" | "open" | "splitStop" | "hangPush" | "fold" | "foldLight" | "foldClose" | "pivotStop" | "pivotScene" | "swingStop" | "swingSlim";
export type Feel = { k: string; v: string; s: string; g: FeelG };
export const methodTalk: Record<string, { aka: string[]; feel: Feel[] }> = {
  "perfect-sliding": {
    aka: ["3연동 중문", "연동 슬라이딩"],
    feel: [
      { k: "여러 짝인데도", v: "한 짝만 밀면", s: "나머지 문짝이 함께 따라와, 넓은 입구도 한 번에 열립니다.", g: "linked" },
      { k: "열어 두면", v: "한쪽으로 모여요", s: "문짝이 한쪽으로 겹쳐, 입구 대부분이 시원하게 열립니다.", g: "gather" },
      { k: "끝에 닿을 때", v: "천천히 멈춰요", s: "끝에서 속도를 줄여, 세게 밀어도 쾅 소리가 나지 않습니다.", g: "stop" },
    ],
  },
  "two-panel-sliding": {
    aka: ["미서기 중문", "2짝 슬라이딩"],
    feel: [
      { k: "큰 유리문도", v: "손끝으로", s: "문을 싣는 바퀴가 무게를 받아, 무거운 유리문도 가볍게 밀려요.", g: "push" },
      { k: "왼쪽 · 오른쪽", v: "어디로든", s: "두 짝이 엇갈려 움직여, 동선에 맞춰 어느 쪽이든 엽니다.", g: "both" },
      { k: "어느 방향이든", v: "끝에서 천천히", s: "양쪽 끝 모두 속도를 줄여, 세게 밀어도 부드럽게 멈춥니다.", g: "stop" },
    ],
  },
  "bi-parting-sliding": {
    aka: ["양개 중문", "양쪽 미닫이"],
    feel: [
      { k: "한쪽만 당겨도", v: "양쪽이 함께", s: "두 문이 맞물려, 가운데에서 같은 속도로 열립니다.", g: "split" },
      { k: "열면", v: "반듯한 대칭", s: "양쪽으로 똑같이 갈라져, 입구가 넓고 단정해 보입니다.", g: "open" },
      { k: "끝에 닿을 때", v: "천천히 멈춰요", s: "양쪽 문 모두 끝에서 속도를 줄여 조용히 섭니다.", g: "splitStop" },
    ],
  },
  pocket: {
    aka: ["매립형 슬라이딩", "벽 속 미닫이"],
    feel: [
      { k: "열어 두면", v: "문이 사라져요", s: "문짝이 벽 속으로 들어가, 두 공간이 하나처럼 이어집니다.", g: "hide" },
      { k: "좁은 곳에서도", v: "자리 차지 없이", s: "문이 열릴 자리가 필요 없어 복도 · 드레스룸에도 달 수 있어요.", g: "slim" },
      { k: "벽 안에서도", v: "흔들림 없이", s: "벽 속에서도 문이 흔들림 없이 반듯하게 움직여요.", g: "steady" },
    ],
  },
  "hidden-hanger": {
    aka: ["히든 도어", "행거 슬라이딩"],
    feel: [
      { k: "바닥은", v: "문턱 없이", s: "바닥에 레일이 없어 로봇청소기도 그대로 지나가요. 대신 천장 안에 레일을 넣는 공사가 필요해요.", g: "flat" },
      { k: "보이는 건", v: "문뿐이에요", s: "레일을 천장 안에 숨겨, 위아래가 깔끔하게 마감됩니다.", g: "hang" },
      { k: "매달린 채", v: "미끄러지듯", s: "문이 천장에 매달려 움직여, 조용하고 부드럽게 열립니다.", g: "hangPush" },
    ],
  },
  folding: {
    aka: ["접이식 도어", "폴딩 중문"],
    feel: [
      { k: "활짝 열면", v: "벽 하나가 통째로", s: "문이 접히며 한쪽으로 모여, 입구 전체가 열립니다.", g: "fold" },
      { k: "접히는 마디마다", v: "가볍게", s: "마디마다 무게를 나눠 받아, 큰 문도 힘들이지 않고 접힙니다.", g: "foldLight" },
      { k: "닫으면 다시", v: "두 공간으로", s: "필요할 때만 크게 열고, 평소엔 공간을 나눠 씁니다.", g: "foldClose" },
    ],
  },
  pivot: {
    aka: ["중앙 회전문", "피벗 중문"],
    feel: [
      { k: "큰 문 한 장도", v: "손끝으로 돌아요", s: "가운데 축에 무게가 모여, 큰 문도 가볍게 돌아갑니다.", g: "turn" },
      { k: "닫힐 때", v: "천천히 멈춰요", s: "닫히는 끝에서 속도를 줄여 조용히 섭니다.", g: "pivotStop" },
      { k: "열리는 모습이", v: "장면이 돼요", s: "들어서는 순간, 문이 도는 모습 자체가 공간의 첫인상이 됩니다.", g: "pivotScene" },
    ],
  },
  swing: {
    aka: ["스윙 도어", "여닫이 중문"],
    feel: [
      { k: "집 안 다른 문과", v: "같은 프레임으로", s: "슬라이딩 문과 같은 프레임 · 유리로 집 전체가 통일됩니다.", g: "frame" },
      { k: "세게 닫아도", v: "부딪히지 않게", s: "닫히는 끝에서 문이 쾅 하고 부딪히지 않게 잡아 줍니다.", g: "swingStop" },
      { k: "작은 입구에도", v: "딱 맞게", s: "욕실 · 파우더룸처럼 작은 공간도 문 하나로 깔끔하게 맞춥니다.", g: "swingSlim" },
    ],
  },
};

/** 유리별 안이 보이는 정도 (11/02 엑셀 「중문 유리」 · 다섯 칸) — n 없으면 디자인마다 다름 */
export const glassView: Record<string, { n?: number; t: string }> = {
  "투명 유리": { n: 5, t: "훤히 보여요" },
  "브론즈 유리": { n: 3, t: "은은하게 비쳐요" },
  "샤틴(불투명) 유리": { n: 2, t: "실루엣만 흐릿하게" },
  "플루트(물결) 유리": { n: 2, t: "형태만 흐릿하게" },
  "아트글라스": { t: "무늬마다 달라요" },
};

/**
 * 방식 상세 「다른 방식과 비교」 표 (11/05 PM) — 소비자 말로 짧게. 바닥 · 자리 판정은 doorFit 과 같은 값을 따른다
 * (rail → 바닥 레일, side · swing → 열 때 필요한 자리). 공사 · 바닥 세부는 본사 확인 전 (가)
 */
export type Compare = { look: string; room: string; floor: string; work: string };
export const methodCompare: Record<string, Compare> = {
  "perfect-sliding": { look: "여러 짝이 한쪽으로 겹침", room: "옆 벽 앞 (겹친 문짝 자리)", floor: "낮은 레일", work: "천장 레일 (노출 · 매립)" },
  "two-panel-sliding": { look: "두 짝이 엇갈려 지나감", room: "옆 벽 앞", floor: "낮은 레일", work: "천장 레일" },
  "bi-parting-sliding": { look: "가운데에서 양쪽으로", room: "양옆 벽 앞", floor: "낮은 레일", work: "천장 레일" },
  pocket: { look: "벽 속으로 사라짐", room: "필요 없음 (벽 속)", floor: "낮은 레일", work: "벽 속 공간 공사" },
  "hidden-hanger": { look: "천장에 매달려 미끄러짐", room: "옆 벽 앞", floor: "레일 없음", work: "천장 매립 공사" },
  folding: { look: "접히며 한쪽으로 모임", room: "문 앞 (접힌 문 자리)", floor: "낮은 레일", work: "천장 · 바닥 레일" },
  pivot: { look: "가운데 축으로 돎", room: "문 앞뒤 (도는 자리)", floor: "레일 없음 · 작은 축", work: "천장 · 바닥 축" },
  swing: { look: "밀거나 당겨 엶", room: "문 앞 (여는 쪽)", floor: "레일 없음", work: "문틀 설치" },
};

/** 문 방식 썸네일 공통 실사 (가로 3:2, 같은 톤 시리즈) — 홈 아코디언 · 상단 메가 메뉴 · /doors 목록 · 다른 방식도 보기. Codex 생성 11/06 (원본 _assets/sources/2-image-3d-gpt/door-wide) */
const DOOR_SLUGS = ["perfect-sliding", "two-panel-sliding", "bi-parting-sliding", "pocket", "hidden-hanger", "folding", "pivot", "swing"];
const doorSet = (dir: string): Record<string, string> => Object.fromEntries(DOOR_SLUGS.map((s) => [s, `/media/doors/${dir}/${s}.webp`]));
export const wideImage = doorSet("wide");
/** 방식 상세 페이지 — 같은 시리즈. hero = 첫 화면 큰 사진(같은 공간을 넓게, 문은 가운데), detail = 「이런 문입니다」 옆 근접 컷 (원본 _assets/sources/2-image-3d-gpt/door-detail) */
export const heroImage = doorSet("hero");
export const detailImage = doorSet("detail");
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
 * /doors 「방식 이름이 낯설다면」(DoorFinder) 고르기 기준 (가) — 본사 확인 전 초안 (10-29 v2 에서 가져옴, 11/06)
 * swing: 문 앞에 여닫을(접힐) 자리가 필요 · wide: 입구를 크게 여는 방식 · rail: 바닥 레일이 있음
 * hide: 열어 두면 문이 안 보임 · side: 문 옆 벽에 문짝이 밀려갈(들어갈) 자리가 필요 · show: 문 자체가 공간의 첫인상 · pick: 이럴 때 맞아요 한 줄
 */
export type DoorFit = { swing: boolean; wide: boolean; rail: boolean; hide: boolean; side: boolean; show: boolean; pick: string };
export const doorFit: Record<string, DoorFit> = {
  "perfect-sliding": { swing: false, wide: true, rail: true, hide: false, side: true, show: false, pick: "넓은 거실 입구를 여러 짝으로 나누고, 열면 한쪽으로 모을 때" },
  "two-panel-sliding": { swing: false, wide: false, rail: true, hide: false, side: true, show: false, pick: "익숙한 미서기 중문을 더 조용하고 가볍게 쓰고 싶을 때" },
  "bi-parting-sliding": { swing: false, wide: true, rail: true, hide: false, side: true, show: false, pick: "거실 입구를 가운데에서 대칭으로 반듯하게 열고 싶을 때" },
  pocket: { swing: false, wide: false, rail: true, hide: true, side: true, show: false, pick: "문이 벽 속으로 숨어 자리를 차지하지 않았으면 할 때" },
  "hidden-hanger": { swing: false, wide: false, rail: false, hide: false, side: true, show: false, pick: "바닥 레일 · 문턱 없이 깔끔하게 이어지길 원할 때" },
  folding: { swing: true, wide: true, rail: true, hide: false, side: false, show: false, pick: "벽 하나를 통째로 열어 두 공간을 크게 이을 때" },
  pivot: { swing: true, wide: true, rail: false, hide: false, side: false, show: true, pick: "현관 · 넓은 거실에서 문 자체를 보여 주고 싶을 때" },
  swing: { swing: true, wide: false, rail: false, hide: false, side: false, show: false, pick: "욕실 · 파우더룸처럼 작은 공간에 문 하나를 달 때" },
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

/** w: 브랜드 「왜 부드럽지」 원리 그림 (BrandSections WhyIcon) — 속도 그래프 · 연동 평면도 · 천장 단면 · 힘 화살표 · 흔들림 그래프 */
export type WhyG = "speed" | "link" | "section" | "force" | "settle";

/**
 * 「왜 이렇게 부드럽지?」 — 소비자 말로 푼 하드웨어 이야기. 홈 FAQ 가 0 · 2 · 3 번을 쓴다 (순서 유지).
 * g: 체감 그림 (FeelIcon). 5번 「튀지 않아요」는 11/02 리서치 · 본사 확인 전 (가)
 */
export const smoothIntro = "큰 유리문 한 짝은 생각보다 무겁습니다. 그 무게를 손끝으로 밀리게 하는 것이 OPK 시스템입니다."; // (가) 무게 숫자는 쓰지 않음

/** 문제가 생기면 — QR → 담당 마스터 → 방문 · 부품 교체 (가) */
export const careFlow = [
  { title: "문에 붙은 QR을 찍어요", desc: "설치한 OPK 마스터와 우리 집 문 구성이 바로 떠요. 모델명을 찾을 필요가 없어요." },
  { title: "담당 마스터가 연락드려요", desc: "증상을 남기면 그 문을 단 OPK 마스터가 먼저 연락드려요." },
  { title: "방문해 고치고, 부품은 바꿔 끼워요", desc: "바퀴 같은 움직이는 부품은 따로 바꿔 끼울 수 있게 만들었어요. 문 전체를 바꿀 필요가 없어요." }, // (가)
];

/** 끝까지 책임 FAQ (가) — 답은 본사 확인 전 */
export const careFaq = [
  { q: "바퀴가 닳으면 문 전체를 바꿔야 하나요?", a: "아니요. 바퀴 같은 움직이는 부품은 따로 바꿔 끼울 수 있게 만들었어요." },
  { q: "보증 기간이 지나면 어떻게 되나요?", a: "보증 기간이 지나도 OPK 코리아가 A/S를 맡아요. 이때는 부품비와 출장비만 받아요." },
  { q: "이사를 가거나 집을 팔면요?", a: "QR 정보는 문에 남아 있어, 새로 사는 분도 같은 방법으로 A/S를 받을 수 있어요." },
  { q: "설치 후 문이 조금 처지거나 뻑뻑해지면요?", a: "높이와 속도는 조절할 수 있어요. QR로 연락 주시면 방문해 다시 맞춰 드려요." },
];

/** 보증 · A/S 조건 (가) — 본사 확인 전 임시 값. 끝까지 책임 페이지가 쓴다 (11/05 PM) */
export const careTerms = {
  warranty: "설치일부터 2년 무상", // (가) 기간 · 범위 확인 필요
  after: "보증 기간이 지나도 부품비 · 출장비만", // (가)
};

/** 걸어온 길 — 11/02 엑셀 「OPK란」 연혁. 1996 · 2026 외에는 본사 확인 전 (가) */
export const history = [
  { year: "1996", title: "부품 회사로 시작", desc: "슬라이딩 도어를 움직이는 부품을 손으로 개발해 회사를 세웠습니다." },
  { year: "2000", title: "생산 기지를 넓힘", desc: "하드웨어 산업이 모인 중산으로 생산을 옮겨 규모를 키웠습니다." }, // (가)
  { year: "2009", title: "끝에서 천천히 멈추는 기술", desc: "문이 끝에서 천천히 멈추게 하는 댐핑 시스템에 집중했습니다." }, // (가)
  { year: "2017", title: "유럽 법인", desc: "독일에 법인을 두고 유럽 시장에 나섰습니다." }, // (가)
  { year: "2022", title: "보이지 않는 시스템", desc: "더 얇고, 장치를 숨기는 「퍼펙트 시스템」을 선보였습니다." }, // (가)
  { year: "2026", title: "OPK 코리아", desc: "한국 법인을 세우고 파주 직영 쇼룸을 준비합니다." },
];

export const brandFacts = [
  { value: "1996", label: "설립", note: "문을 움직이는 부품 회사로 시작" },
  { value: "30년", label: "직접 만들어 온 시간", note: "연구 · 금형 · 가공 · 조립" },
  { value: "파주", label: "직영 쇼룸", note: "오픈 준비 중" },
];
/** 비전 — 일정은 미확정, 「계획 예시」로만 쓴다 (v4 1장) */
export const vision = [
  { when: "지금", title: "파주 직영 쇼룸 준비", desc: "OPK 시스템을 직접 열어 보고 고르는 공간을 만들고 있습니다." },
  { when: "2027년 (계획)", title: "OPK 코리아 런칭", desc: "맞춤 고급 중문 「OPK 시스템」을 한국 소비자에게 처음 선보입니다." },
  { when: "내년 중반 (계획)", title: "본격 영업 · 파트너 확대", desc: "OPK를 쓰는 브랜드 · 협력업체와 함께 전국으로 넓혀 갑니다." },
  { when: "그다음", title: "더 많은 집에 OPK 문을", desc: "하이엔드 중문을, 우리 집에. 오래 쓰는 문의 기준이 되겠습니다." },
];
/** 만드는 과정 — 사진은 본사 공장 실사 (public/media/factory, 원본 factory-1~6.jpg 에서 잘라 냄) */
export const manufacturing = [
  { title: "연구개발 · 설계", desc: "문을 움직이는 부품을 하나의 시스템으로 설계합니다.", photo: "/media/factory/f-1.jpg" },
  { title: "자체 금형", desc: "부품 금형을 직접 만들어 개발과 품질을 한곳에서 관리합니다.", photo: "/media/factory/f-2.jpg" },
  { title: "정밀 가공", desc: "알루미늄 · 금속 부품을 직접 가공해 치수를 맞춥니다.", photo: "/media/factory/f-3.jpg" },
  { title: "조립 · 검수", desc: "시스템 단위로 조립하고 출고 전에 검수합니다.", photo: "/media/factory/f-4.jpg" },
];
export const smoothStory: { q: string; a: string; photo: string; g: FeelG; w: WhyG }[] = [
  { q: "세게 밀어도 쾅 닫히지 않아요", a: "끝에 닿기 전에 속도가 줄어, 천천히 멈춥니다. 문 안에 숨은 장치가 대신 힘을 받아 줍니다.", photo: "/media/generated/precision-detail.webp", g: "stop", w: "speed" },
  { q: "한 짝만 밀었는데 다 열려요", a: "문짝끼리 서로 이어져 있어, 한 짝을 밀면 나머지가 함께 따라옵니다.", photo: "/media/generated/sliding-wide.webp", g: "linked", w: "link" },
  { q: "바닥에 레일이 없어요", a: "행거도어는 문이 천장에 매달려 움직여, 바닥이 문턱 없이 이어집니다. 천장 안에 레일을 넣는 공사가 함께 필요합니다.", photo: "/media/generated/gallery-wide.webp", g: "flat", w: "section" },
  { q: "무거운 유리문인데 가벼워요", a: "문을 싣는 바퀴가 무게를 대신 받아, 손에는 무게가 거의 전해지지 않습니다.", photo: "/media/generated/precision-detail.webp", g: "push", w: "force" },
  { q: "닫힐 때 문이 튀지 않아요", a: "문을 매단 장치가 충격을 한 번 더 받아 줘, 닫히는 순간 문이 튀거나 흔들리지 않습니다.", photo: "/media/generated/precision-detail.webp", g: "steady", w: "settle" }, // (가)
];
/** 끝까지 책임 — A/S 기간은 숫자 없이 (확인 필요) */
export const careSteps = [
  { title: "쇼룸에서 직접 확인", desc: "달기 전에 실물로 열고 닫아 보고 고릅니다." },
  { title: "OPK 마스터가 설치", desc: "교육을 받은 OPK 마스터가 책임지고 설치합니다." },
  { title: "문에 QR 하나", desc: "설치한 OPK 마스터와 문 구성 정보가 QR에 남습니다. 문제가 생기면 QR을 찍어 바로 연락할 수 있습니다." },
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
  /** 방문 조건 (가) — 본사 확인 전 */
  terms: {
    duration: "약 1시간", // (가)
    doors: "방식 8가지 실물", // (가) 전시 구성 확인 필요
    transit: "경의중앙선 문산역에서 택시 약 10분", // (가) 주소 확정 후 다시 확인
    car: "자유로 문산 방면, 내비게이션에 「OPK 파주 쇼룸」", // (가)
    parking: "쇼룸 앞 무료 주차", // (가)
  },
  /** 쇼룸에 오면 — 방문 동선 4장면 (11/05 PM, 사진은 연출 · Codex 생성) */
  visit: [
    { title: "도착하면", desc: "예약한 시간에 맞춰 담당자가 맞이해요. 관심 있는 문과 공간을 먼저 여쭤봐요.", photo: "/media/generated/showroom-arrive.webp" },
    { title: "직접 열어 봐요", desc: "방식 8가지를 실제 크기로 나란히. 세게 밀어도 끝에서 천천히 멈추는 걸 손으로 느껴 보세요.", photo: "/media/generated/showroom-try.webp" },
    { title: "만져 보고 골라요", desc: "유리 · 프레임 색 · 손잡이 샘플을 우리 집 조명 아래 보듯 직접 대 보고 골라요.", photo: "/media/generated/showroom-consult.webp" },
    { title: "우리 집에 맞춰요", desc: "가져온 사진 · 치수로 방식과 크기를 정하고, 우리 집 기준 가격을 안내해 드려요.", photo: "/media/generated/history-showroom.webp" },
  ],
  /** 신청부터 설치까지 — who: 누가 · when: 언제 (가) */
  flow: [
    { title: "신청", desc: "원하는 날짜와 관심 있는 문을 남겨 주세요.", who: "고객님", when: "온라인 신청" },
    { title: "확인 연락", desc: "담당자가 방문 일정을 확인해 연락드립니다.", who: "OPK 담당자", when: "영업일 1일 안에" },
    { title: "쇼룸 상담", desc: "실물을 보며 공간 · 디자인 · 맞춤 옵션을 정합니다.", who: "쇼룸 상담", when: "약 1시간" },
    { title: "실측 · 설치", desc: "OPK 마스터가 집에 와서 실측하고 책임지고 설치합니다.", who: "OPK 마스터", when: "일정은 상담 때" },
  ],
};
/* ───────── 엔터프라이즈 ───────── */

/**
 * 레일 · 문짝 조합 — 코드: 숫자 = 움직이는 짝 수 · S 슬라이딩 · F 고정. 도식은 BrandSections/EntSections ComboIcon.
 * 문짝 폭 · 하중 · 레일 폭은 본사 카탈로그 확인 전 (가) — 화면엔 「확인 중」
 */
export const combos = [
  { code: "1S", draw: "s1", desc: "한 짝 슬라이딩", method: "행거도어 · 포켓도어" },
  { code: "2S", draw: "s2", desc: "두 짝 연동", method: "2연동 슬라이딩 도어" },
  { code: "3S", draw: "s3", desc: "세 짝 연동", method: "퍼펙트 슬라이딩 도어", hot: true },
  { code: "2S1F", draw: "s2f1", desc: "두 짝 연동 + 고정 한 짝", method: "퍼펙트 슬라이딩 도어", hot: true },
  { code: "4S", draw: "s4", desc: "네 짝 연동", method: "퍼펙트 슬라이딩 도어" },
  { code: "5S", draw: "s5", desc: "다섯 짝 연동", method: "퍼펙트 슬라이딩 도어" },
  { code: "6S", draw: "s6", desc: "여섯 짝 연동", method: "퍼펙트 슬라이딩 도어" },
  { code: "양개 2짝", draw: "bi", desc: "가운데에서 양쪽으로", method: "양개 슬라이딩 도어" },
  { code: "폴딩 N짝", draw: "fold", desc: "접혀서 한쪽으로", method: "폴딩도어" },
  { code: "피벗 1짝", draw: "pivot", desc: "가운데 축 회전", method: "피벗도어" },
  { code: "여닫이 1짝", draw: "swing", desc: "경첩으로 여닫음", method: "여닫이도어" },
];

/** 시스템이 문이 되기까지 — OPK → OPK 코리아 → 파트너 → 소비자 */
export const entChain = [
  { name: "OPK", role: "시스템 설계 · 생산", pass: "시스템", tag: "" },
  { name: "OPK 코리아", role: "국내 공급 · 자료 · 교육 · 쇼룸", pass: "시스템 · 자료 · 교육", tag: "저희" },
  { name: "파트너", role: "공장 제작 · 브랜드 판매 · 마스터 시공", pass: "완성된 문 · 시공 · A/S", tag: "귀사" },
  { name: "소비자", role: "상담 · 쇼룸에서 문을 고르는 고객", pass: "", tag: "" },
];

/** B2B 자주 묻는 질문 (가) — 답은 본사 확인 전 */
export const entFaq = [
  { q: "최소 주문 수량이 있나요?", a: "방식과 공급 형태에 따라 다릅니다. 현장 규모를 남겨 주시면 맞춰 안내드립니다." },
  { q: "가격표를 받을 수 있나요?", a: "가격은 공급 형태 · 물량 · 지역에 따라 달라, 업체 확인 뒤 견적으로 안내드립니다." },
  { q: "납기는 얼마나 걸리나요?", a: "규격 · 물량이 정해지면 일정을 함께 정합니다. 현장 납기를 먼저 알려 주시면 맞춰 검토합니다." },
  { q: "샘플 박스는 무료인가요?", a: "사업자 확인 뒤 보내 드립니다. 비용 · 수량 기준은 확인 중이며, 연락드릴 때 안내드립니다." },
  { q: "도면(CAD)을 받을 수 있나요?", a: "방식별 단면 도면을 준비하고 있습니다. 파트너 문의에 적어 주시면 먼저 보내 드립니다." },
];

/** 파트너 유형별 — 누구 · 받는 것 · 시작 방법. type = 파트너 문의서 업체 유형(PARTNER_TYPES) */
export const entPartners = [
  { type: "OPK를 쓰는 브랜드", who: "자체 브랜드로 중문을 파는 회사", get: ["OPK 시스템 규격 공급", "브랜드 · 디자인 협의", "카탈로그 · 판매 자료"], start: "샘플 박스로 품질 확인 → 사양 · 수량 상담" },
  { type: "문 제작 공장", who: "중문 · 실내문을 직접 만드는 공장", get: ["골조 · 하드웨어 규격 공급", "레일 · 문짝 조합 규격표", "가공 · 조립 가이드"], start: "도면 · 생산 규모를 남기면 규격 협의" },
  { type: "건설사 · 시공사", who: "공동주택 · 상업 공간 현장", get: ["현장 규모별 시스템 구성", "세대 수 기준 일정 · 물량 협의", "시공 방법 · 현장 지원"], start: "현장 개요 · 세대 수 · 납기를 남기면 제안" },
  { type: "하드웨어 구매", who: "레일 · 롤러 · 댐퍼 부품이 필요한 업체", get: ["OPK 하드웨어 · OPK DE 공급", "부품 코드 · 규격 자료", "하드웨어 샘플 박스"], start: "필요 부품 · 수량을 남기면 견적 · 공급 안내" },
];

/** 거래 절차 — 문의부터 납품까지 5단계 · 걸리는 때 (가) */
export const entProcess = [
  { title: "파트너 문의", desc: "업체 유형 · 현장 규모 · 필요한 자료를 남깁니다.", when: "약 3분", get: "담당자 연락" },
  { title: "샘플 박스", desc: "업체 확인 뒤 샘플 박스와 카탈로그를 보내 드립니다.", when: "확인 후 약 1주", get: "샘플 박스 · 카탈로그" },
  { title: "견적 · 도면 확인", desc: "도면 · 물량을 보고 조합 · 규격과 견적을 드립니다.", when: "도면 받고 약 3일", get: "조합 제안 · 견적서" },
  { title: "계약", desc: "공급 형태 · 단가 · 납기 · A/S 범위를 정해 계약합니다.", when: "협의", get: "공급 계약서" },
  { title: "납품 · 시공 교육", desc: "시스템을 납품하고, 첫 현장에 맞춰 시공을 교육합니다.", when: "현장 일정", get: "시스템 · 첫 현장 교육" },
];

/** 어떤 일을 하시나요 — 역할로 고르는 입구 (홈) */
export const entRoles = [
  { title: "문 제작 공장", desc: "골조 · 유리 · 하드웨어를 받아 문을 만듭니다", href: "/enterprise/system", go: "시스템 & 하드웨어", img: "/media/factory/f-2.jpg", real: true },
  { title: "OPK를 쓰는 브랜드", desc: "OPK 시스템으로 만든 문을 우리 브랜드로 팝니다", href: "/enterprise/partners", go: "파트너", img: "/media/generated/showroom-consult.webp" },
  { title: "건설사 · 설계", desc: "현장 단위로 맞는 문을 넣습니다", href: "/enterprise/system#combo", go: "조합 · 규격", img: "/media/generated/ent-builder.webp" },
  { title: "하드웨어 구매 업체", desc: "OPK 하드웨어만 따로 삽니다", href: "/enterprise/system#hardware", go: "하드웨어 라인업", img: "/media/generated/history-origin.webp" },
  { title: "시공 업체 · 시공 기사", desc: "OPK 문을 시공하고 A/S까지 맡습니다", href: "/enterprise/master", go: "OPK 마스터", img: "/media/generated/ent-master.webp" },
];

/** OPK 코리아가 드리는 것 — 구체적인 약속 4 (11/05 PM 시안 반영) */
export const entValue = [
  { k: "발주처 하나", v: "골조 · 유리 · 하드웨어 · 손잡이를 한 번에, 한곳에서 받습니다.", ic: "one", proof: "발주 창구 1곳" },
  { k: "도면에 맞춘 구성", v: "도면 · 현장 사진을 보고 맞는 방식과 조합을 제안합니다.", ic: "plan", proof: "도면 받고 약 3일 안에 제안" },
  { k: "납품 때 시공 교육", v: "받은 시스템을 같은 품질로 달 수 있도록 설치를 교육합니다.", ic: "teach", proof: "첫 현장에서 함께 시공" },
  { k: "파트너 영업 보호", v: "파트너의 고객에게 직접 영업하지 않고, 판매 가격을 지킵니다.", ic: "guard", proof: "직접 영업 없음 · 가격 유지" },
];

/** 하드웨어 라인업 (가) — OPK DE 정의 · 공급 범위 확인 전 */
export const hwLineup = [
  { name: "OPK 하드웨어", tag: "표준", desc: "레일 · 롤러 · 댐퍼 · 연동 장치. 방식별 OPK 시스템의 기본 구동부입니다.", items: ["상부 레일 · 하부 가이드", "롤러 · 행거", "양방향 댐퍼 · 연동 장치"] },
  { name: "OPK DE", tag: "한국 고급형", desc: "한국 시장용으로 따로 설계한 고급형 라인입니다. OPK 코리아가 국내 공급합니다.", items: ["새로 설계한 레일", "큰 지름 롤러", "길이가 다른 댐퍼"] },
];

/** OPK 마스터 (가) — 제도 세부 · 앱 · 주문 배정 방식은 본사 확인 전 */
export const masterInfo = {
  who: [
    { title: "개인사업자 시공 기사", desc: "사업자 인증 뒤 OPK 교육 · 평가를 거쳐 주문을 받습니다." },
    { title: "시공 업체", desc: "소속 기사가 신청하면 업체가 승인하고, 기사마다 같은 교육 · 평가를 거칩니다." },
  ],
  steps: [
    { title: "관심 등록", desc: "파트너 문의에서 「시공 기사 (OPK 마스터)」를 고릅니다.", need: "연락처 · 활동 지역" },
    { title: "사업자 인증 · 소속 승인", desc: "개인사업자는 사업자 인증, 업체 소속은 업체 승인을 받습니다.", need: "사업자등록증 또는 소속 업체 승인" },
    { title: "OPK 교육 · 평가", desc: "방식별 실측 · 설치 · 조정 교육을 받고 평가를 통과합니다.", need: "교육 참석 · 평가 (일정 확인 중)" },
    { title: "주문 받기 시작", desc: "지역 · 자격에 맞는 설치 주문을 받습니다.", need: "OPK 마스터 등록 완료" },
  ],
  orders: [
    { t: "내 지역 주문만 알림", d: "활동 지역 · 자격에 맞는 주문이 알림으로 옵니다." },
    { t: "먼저 수락하면 배정", d: "알림을 받은 마스터 중 먼저 수락한 사람이 맡습니다." },
    { t: "새 마스터에게도 기회", d: "새로 시작한 마스터에게도 주문 기회를 나눕니다." },
    { t: "거절해도 불이익 없음", d: "일정이 맞지 않으면 거절해도 됩니다." },
  ],
  promise: [
    { k: "직접 방문", v: "OPK 마스터가 직접 방문해 실측 · 설치합니다.", who: "실측부터 설치까지 한 사람" },
    { k: "과정 기록", v: "설치 과정을 사진으로 남기고 문에 QR을 붙입니다.", who: "고객이 QR로 기록 확인" },
    { k: "고객 확인", v: "설치가 끝나면 고객이 직접 확인하고 완료합니다.", who: "확인해야 완료 처리" },
    { k: "A/S 연결", v: "A/S를 신청하면 설치한 마스터에게 다시 연결됩니다.", who: "설치한 마스터가 다시 방문" },
  ],
  gets: [
    { k: "OPK 제품 · 설치 교육", v: "방식별 실측 · 설치 · 조정 교육" },
    { k: "시공 자료 · 영상", v: "설치 설명서와 방식별 설치 영상" },
    { k: "주문 관리 도구", v: "주문 알림 · 수락 · 기록을 한곳에서 (준비 중)" },
    { k: "브랜드 유니폼 · 소품", v: "현장에서 OPK 마스터임을 알리는 유니폼" },
  ],
};

/** 부품별 선택지 — 11/02 엑셀 「중문 알루미늄 · 유리」. 실제 공급 목록은 본사 확인 (가) */
export const partOptions = {
  frame: [
    { group: "분체도장", note: "색을 입힌 매끈한 마감 · 색 선택 폭이 넓음", items: [{ n: "블랙", c: "#1b1c1e" }, { n: "화이트", c: "#f3f2ee" }, { n: "다크그레이", c: "#4a4c4f" }, { n: "아이보리", c: "#e8e0cf" }] },
    { group: "아노다이징", note: "금속 질감 · 생활 스크래치에 강함", items: [{ n: "샴페인", c: "#c9b48d" }, { n: "실버", c: "#b9bcc0" }, { n: "브론즈", c: "#7a5f45" }, { n: "다크브론즈", c: "#4b3a2c" }] },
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
    { n: "바 손잡이", v: "세로로 긴 바 · 잡기 쉬움" },
    { n: "손잡이 없음", v: "프레임을 잡고 여는 가장 단정한 면" },
  ],
};

/** 파트너가 받는 것 — 판매 · 시공 도구 (가) */
export const partnerKit = [
  { k: "카탈로그", v: "방식 · 디자인 · 맞춤 옵션을 담은 판매용 카탈로그" },
  { k: "고품질 이미지", v: "공간 · 디테일 연출 이미지 원본 (계약 파트너)" },
  { k: "시공 방법", v: "방식별 설치 설명서 · 설치 영상" },
  { k: "교육 자료", v: "제품 · 결합 · 조정 교육 자료와 현장 교육" },
  { k: "샘플", v: "하드웨어 · 골조 · 유리 샘플 박스" },
  { k: "소비자 사이트 연결", v: "OPK 사이트 상담 고객을 지역 파트너에게 연결 (예정)" },
];

export const partnerWays = [
  { title: "OPK를 쓰는 브랜드", desc: "자체 브랜드로 문을 만들고, 안에는 OPK 시스템을 씁니다." },
  { title: "문 제작 공장", desc: "골조 · 유리 · 하드웨어 · 손잡이를 OPK 시스템 규격으로 공급받아 제작합니다." },
  { title: "건설사 · 시공사", desc: "현장 규모에 맞춰 시스템 구성과 시공 방법을 함께 정합니다." },
  { title: "하드웨어 구매", desc: "OPK 하드웨어 · OPK DE를 OPK 코리아를 통해 공급받습니다." },
];
/** OPK를 쓰는 브랜드 — 노출 범위 · 동의 확인 전 (가). 이름 대신 자리만 */
export const partnerBrands = Array.from({ length: 6 }, (_, i) => ({ name: `파트너 ${i + 1}`, confirmed: false }));
export const systemParts = [
  { key: "frame", name: "골조", desc: "문짝을 이루는 알루미늄 프로파일. 색 · 두께 · 간살을 고릅니다.", b2c: { name: "프레임", desc: "문의 뼈대예요. 색과 굵기를 고릅니다." } },
  { key: "glass", name: "유리", desc: "8~11mm 유리. 투명 · 샤틴 · 브론즈 · 아트글라스.", b2c: { name: "유리", desc: "안이 보이는 정도와 무늬를 고릅니다." } },
  { key: "hardware", name: "하드웨어", desc: "레일 · 롤러 · 댐퍼 · 연동 장치. 문의 움직임을 만듭니다.", b2c: { name: "움직이는 장치", desc: "밀 때의 가벼움과 끝에서 멈추는 느낌을 만듭니다." } },
  { key: "handle", name: "손잡이", desc: "일자 · 매립 · 손잡이 없는 문까지.", b2c: { name: "손잡이", desc: "일자 · 매립 · 손잡이 없는 문까지." } },
];
export type Resource = { cat: string; title: string; format: string; size: string; ready: boolean; method?: string; thumb: string; lang?: string; date?: string; dur?: string };
export const resources: Resource[] = [
  { cat: "카탈로그", title: "OPK 시스템 카탈로그 2026", format: "PDF", size: TBA, ready: false, thumb: "/media/generated/ent-kit.webp", lang: "한국어" },
  { cat: "카탈로그", title: "OPK DE 제품 소개", format: "PDF", size: TBA, ready: false, thumb: "/media/generated/history-origin.webp", lang: "한국어" },
  { cat: "규격", title: "레일 · 문짝 조합 규격표", format: "PDF", size: TBA, ready: false, thumb: "/media/generated/ent-builder.webp", lang: "한국어" },
  { cat: "도면", title: "방식별 단면 도면", format: "DWG · PDF", size: TBA, ready: false, thumb: "/media/generated/ent-builder.webp" },
  { cat: "시공 방법", title: "퍼펙트 슬라이딩 도어 시공 가이드", format: "PDF", size: TBA, ready: false, method: "perfect-sliding", thumb: "/media/doors/perfect-sliding-1.jpg", lang: "한국어" },
  { cat: "시공 방법", title: "행거도어 천장 매립 시공 가이드", format: "PDF", size: TBA, ready: false, method: "hidden-hanger", thumb: "/media/doors/hidden-hanger-1.jpg", lang: "한국어" },
  { cat: "시공 방법", title: "양개 슬라이딩 도어 — 설치 영상", format: "영상", size: TBA, ready: false, method: "bi-parting-sliding", thumb: "/media/doors/bi-parting-sliding-1.jpg", lang: "한국어 자막", dur: "6:47" },
  { cat: "시공 방법", title: "2연동 슬라이딩 도어 — 설치 영상", format: "영상", size: TBA, ready: false, method: "two-panel-sliding", thumb: "/media/doors/two-panel-sliding-2.jpg", lang: "한국어 자막", dur: "3:36" },
  { cat: "시공 방법", title: "퍼펙트 슬라이딩 도어(3~6연동) — 설치 영상", format: "영상", size: TBA, ready: false, method: "perfect-sliding", thumb: "/media/doors/perfect-sliding-2.jpg", lang: "한국어 자막", dur: "5:53" },
  { cat: "시공 방법", title: "피벗도어 — 설치 영상", format: "영상", size: TBA, ready: false, method: "pivot", thumb: "/media/doors/pivot-1.jpg", lang: "영어 · 한국어 자막", dur: "3:38" },
  { cat: "시공 방법", title: "포켓도어 — 설치 영상", format: "영상", size: TBA, ready: false, method: "pocket", thumb: "/media/doors/pocket-1.jpg", lang: "영어 · 한국어 자막", dur: "4:28" },
  { cat: "시공 방법", title: "폴딩도어 — 설치 영상", format: "영상", size: TBA, ready: false, method: "folding", thumb: "/media/generated/folding-wide.webp", lang: "영어 · 한국어 자막", dur: "5:15" },
  { cat: "교육 자료", title: "알루미늄 · 유리 결합 영상", format: "영상", size: TBA, ready: false, thumb: "/media/factory/f-6.jpg", lang: "한국어 자막", dur: "2:26" },
  { cat: "교육 자료", title: "OPK 마스터 교육 자료", format: "PDF", size: TBA, ready: false, thumb: "/media/generated/ent-master.webp", lang: "한국어" },
];
export const sampleBoxes = [
  { name: "하드웨어 박스", desc: "롤러 · 댐퍼 · 레일 단면 샘플" },
  { name: "골조 박스", desc: "프레임 색 · 단면 샘플" },
  { name: "유리 박스", desc: "유리 종류별 조각 샘플" },
];
export const PARTNER_TYPES = ["OPK를 쓰는 브랜드", "문 제작 공장", "인테리어 · 설계", "건설사 · 시공사", "하드웨어 구매", "시공 기사 (OPK 마스터)", "기타"] as const;
