import type { DoorKind } from "./products";
import { draft } from "./draft";

/**
 * 도어 시스템 8종 (Docs/prd-03-doors.md 8장).
 * 이 배열 하나를 목록 · 상세 · 홈 카드 · 문의 폼 · 자료실 필터가 같이 쓴다.
 * 값이 null 이면 그 항목은 화면에서 빠진다. 확인 중인 값은 null 로 두고 pending 에 사유를 적는다.
 */
export type DoorKey = "perfect-sliding" | "two-panel-sliding" | "bi-parting-sliding" | "pocket" | "hidden-hanger" | "folding" | "pivot" | "swing";
export type FeatureIcon = "link" | "mount" | "rail" | "damping" | "load" | "width" | "split" | "pocket" | "height" | "pivot" | "stop" | "frame" | "magnet" | "hidden";
export type PartIcon = "rail" | "roller" | "damper" | "linkage" | "guide" | "hinge" | "pivot" | "stop" | "magnet" | "frame" | "handle" | "bar";
export type InstallMode = "exposed" | "recessed" | "frame";

export type SpecRow = [label: string, value: string | null];
export type Door = {
  key: DoorKey;
  name: string;
  /** 보조 줄 — 현장 용어 */
  alias: string;
  /** 열리는 방식 한 줄 (목록 카드) */
  how: string;
  /** 상단 한 문장 (안) */
  lead: string;
  main?: boolean;
  /** 대표 사양 1개 (목록 메인 카드) */
  keySpec?: [string, string];
  art: DoorKind;
  /** Door3D 모델 이름 */
  model3d: string;
  features: { icon: FeatureIcon; title: string; value: string; unit?: string }[];
  motion: { desc: [string, string]; modes?: { name: string; desc: string }[] } | null;
  /** 행거: 열리는 방식 대신 천장 매립 단면 */
  hiddenStructure?: boolean;
  parts: { icon: PartIcon; name: string; role: string }[];
  /** 판매형이 둘이면 형식별로 나눈다 */
  specs: { form?: string; rows: SpecRow[] }[];
  install: { modes: InstallMode[]; note?: string; videoDoor?: boolean } | null;
  /** 포켓 · 행거: 설치 방식 대신 설치 조건 */
  conditions?: string[];
  spaces: string[];
  official?: string;
  media?: { video: string; poster: string };
  pending: string[];
};

export const SPEC_SOURCE = "출처: 2025 Perfect System 카탈로그 · 옵션에 따라 다를 수 있습니다";

export const doors: Door[] = [
  {
    key: "perfect-sliding",
    name: "퍼펙트 슬라이딩 도어",
    alias: "3~6연동 중문",
    how: "여러 짝이 한쪽으로 겹쳐 열립니다",
    lead: "여러 짝의 문이 하나처럼, 한쪽으로 겹쳐 열립니다.",
    main: true,
    keySpec: ["문 폭", "600mm 이상"],
    art: "three",
    model3d: "perfect-sliding",
    features: [
      { icon: "link", title: "연동", value: "한 짝만 밀면", unit: "나머지가 따라옴" },
      { icon: "mount", title: "설치 방식", value: "노출 · 매립", unit: "천장 두 방식" },
      { icon: "rail", title: "3연 상부 레일 폭", value: "150", unit: "mm" },
    ],
    motion: {
      desc: ["안쪽 문 한 짝을 밀면 연동 장치가 나머지 문을 끌어, 여러 짝이 한쪽으로 겹쳐 열립니다.", "3연동 기준 도식입니다. 연동 방식은 2+1과 3+0 두 가지입니다."],
    },
    parts: [
      { icon: "rail", name: "3연 상부 레일", role: "폭 150mm, 문 세 짝이 각자의 줄을 달립니다." },
      { icon: "roller", name: "행거·롤러", role: "문짝을 레일에 매달고 굴러가며 무게를 받습니다." },
      { icon: "linkage", name: "연동 장치", role: "한 짝을 밀면 나머지 문이 함께 움직이게 이어 줍니다." },
      { icon: "damper", name: "댐퍼", role: "문이 끝에 닿기 전에 속도를 줄여 천천히 멈춥니다." },
      { icon: "guide", name: "하부 가이드", role: "바닥에서 문짝이 흔들리지 않게 잡아 줍니다." },
    ],
    specs: [{ rows: [["문짝 하중", draft("80kg 이하")], ["문 폭", "600mm 이상"], ["문 높이", draft("2700mm 이하")], ["감속(댐핑)", draft("양방향 감속")], ["설치 방식", "천장 노출 · 천장 매립"], ["문 두께", draft("40mm")], ["유리 두께", "8~11mm"]] }], // draft() = 가데이터
    install: { modes: ["exposed", "recessed"], videoDoor: true },
    spaces: ["거실 중문", "현관 중문", "드레스룸", "사무실 회의실"],
    official: "Stacking 3 Doors / Linkage door",
    media: { video: "/media/sys-3-doors.mp4", poster: "/media/sys-3-doors.jpg" },
    pending: ["하중 60 / 80kg — 한국 판매 제품이 Stacking 3 Doors인지 Linkage door인지 확인 중", "문 두께 40 / 45mm 확인 중", "감속 여부 확인 중", "4~6연동 근거 확인 중", "3연동 · 4연동 설치 영상 한국어 자막 제작 후 공개"],
  },
  {
    key: "two-panel-sliding",
    name: "2연동 슬라이딩 도어",
    alias: "미서기 도어",
    how: "두 짝이 엇갈려 열립니다",
    lead: "두 짝이 엇갈려 열리고, 양쪽 끝에서 천천히 멈춥니다.",
    art: "two",
    model3d: "2-doors",
    features: [
      { icon: "damping", title: "감속", value: "양방향", unit: "열 때 · 닫을 때" },
      { icon: "load", title: "문짝 하중", value: "80", unit: "kg 이하" },
      { icon: "mount", title: "설치 방식", value: "노출 · 매립", unit: "천장 두 방식" },
    ],
    motion: { desc: ["두 짝이 서로 다른 레일에서 엇갈려 움직입니다.", "열 때도 닫을 때도 양쪽 끝에서 속도를 줄여 멈춥니다."] },
    parts: [
      { icon: "rail", name: "2연 상부 레일", role: "두 짝이 서로 다른 줄을 달리는 레일입니다." },
      { icon: "roller", name: "행거·롤러", role: "문짝을 레일에 매달고 굴러가며 무게를 받습니다." },
      { icon: "damper", name: "양쪽 댐퍼", role: "열 때와 닫을 때 모두 끝에서 천천히 멈춥니다." },
      { icon: "guide", name: "하부 가이드", role: "바닥에서 문짝의 흔들림을 잡아 줍니다." },
    ],
    specs: [{ rows: [["문짝 하중", "80kg 이하"], ["문 폭", "600mm 이상"], ["감속(댐핑)", "양방향 감속"], ["설치 방식", "천장 노출 · 천장 매립"], ["문 두께", draft("40mm")], ["유리 두께", "8~11mm"]] }], // draft() = 가데이터
    install: { modes: ["exposed", "recessed"], videoDoor: true },
    spaces: ["현관 중문", "거실", "주방", "사무실"],
    official: "Overlap Sliding Door (A01G)",
    media: { video: "/media/sys-2-doors.mp4", poster: "/media/sys-2-doors.jpg" },
    pending: ["한국 판매 문 두께 40 / 45mm 확인 중"],
  },
  {
    key: "bi-parting-sliding",
    name: "양개 슬라이딩 도어",
    alias: "양개 중문 · 연동형(Synchro)",
    how: "가운데에서 양쪽으로 열립니다",
    lead: "한쪽만 열어도, 가운데에서 양쪽이 함께 열립니다.",
    art: "synchro",
    model3d: "synchro",
    features: [
      { icon: "split", title: "열림", value: "양쪽 동시", unit: "가운데에서" },
      { icon: "damping", title: "감속", value: "양방향", unit: "열 때 · 닫을 때 · 일반형" },
      { icon: "width", title: "문 폭", value: "600", unit: "mm 이상" },
    ],
    motion: {
      desc: ["넓은 개구부를 가운데에서 대칭으로 엽니다.", "일반형과 연동형은 감속·하중이 달라, 현장에 맞는 형식을 골라야 합니다."],
      modes: [{ name: "일반형", desc: "두 짝이 각자 열립니다." }, { name: "연동형(Synchro)", desc: "한 짝을 열면 반대쪽도 함께 열립니다." }],
    },
    parts: [
      { icon: "rail", name: "상부 레일", role: "양쪽 문짝이 달리는 레일입니다." },
      { icon: "roller", name: "행거·롤러", role: "문짝을 레일에 매달고 굴러가며 무게를 받습니다." },
      { icon: "damper", name: "양쪽 댐퍼", role: "일반형은 양쪽 끝에서 천천히 멈춥니다." },
      { icon: "linkage", name: "연동 장치", role: "연동형에서 한쪽을 열면 반대쪽이 함께 열리게 잇습니다." },
      { icon: "guide", name: "하부 가이드", role: "바닥에서 문짝의 흔들림을 잡아 줍니다." },
    ],
    specs: [
      { form: "일반형", rows: [["문짝 하중", "80kg 이하"], ["문 폭", "600mm 이상"], ["감속(댐핑)", "양방향 감속"], ["문 두께", "40mm"], ["유리 두께", "8~11mm"]] },
      { form: "연동형 A21", rows: [["문짝 하중", "60kg"], ["문 폭", "600mm 이상"], ["감속(댐핑)", "감속 없음"], ["문 두께", "40mm"], ["유리 두께", "8~11mm"]] },
    ],
    install: { modes: [], videoDoor: true },
    spaces: ["거실", "사무실 회의실", "로비 간이 파티션"],
    official: "Synchronized Door (A21)",
    media: { video: "/media/sys-synchro.mp4", poster: "/media/sys-synchro.jpg" },
    pending: ["판매형(일반형 / 연동형) 결정 대기 — 결정되면 형식 탭을 하나로 줄임"],
  },
  {
    key: "pocket",
    name: "포켓 도어",
    alias: "벽 속 미닫이",
    how: "벽 속으로 들어가 사라집니다",
    lead: "열면 문이 벽 안으로 사라집니다.",
    art: "pocket",
    model3d: "pocket",
    features: [
      { icon: "pocket", title: "열면", value: "벽 속으로", unit: "문짝이 숨음" },
      { icon: "load", title: "문짝 하중", value: "80", unit: "kg 이하" },
      { icon: "width", title: "문 폭", value: "630", unit: "mm 이상" },
    ],
    motion: { desc: ["문짝이 벽 속 포켓 공간으로 미끄러져 들어갑니다.", "열어 둔 문이 차지하는 자리가 없어 공간이 넓어 보입니다."] },
    parts: [
      { icon: "rail", name: "상부 레일", role: "벽 속까지 이어지는 레일입니다." },
      { icon: "roller", name: "행거·롤러", role: "문짝을 레일에 매달고 굴러가며 무게를 받습니다." },
      { icon: "guide", name: "하부 가이드", role: "벽 속으로 들어가는 문짝을 바르게 잡아 줍니다." },
    ],
    specs: [{ rows: [["문짝 하중", "80kg 이하"], ["문 폭", "630mm 이상"], ["감속(댐핑)", draft("닫힐 때 감속")], ["문 두께", "40mm"], ["유리 두께", "8~11mm"]] }],
    install: null,
    conditions: ["문짝이 들어갈 포켓 공간을 벽 안에 만들어야 합니다.", "벽체 공사가 필요해 설계 단계에서 결정합니다.", "벽체 두께와 포켓 공간 크기는 상담으로 안내해 드립니다."],
    spaces: ["거실과 주방 사이", "안방", "드레스룸", "좁은 복도"],
    media: { video: "/media/sys-pocket-hidden.mp4", poster: "/media/sys-pocket-hidden.jpg" },
    pending: ["한쪽 / 양개 포켓 판매 여부 확인 중", "감속 여부 확인 중", "포켓 프레임 포함 여부 확인 중", "벽체 두께 · 포켓 공간 크기 확인 중", "도면 없음 → 우선 요청 대상"],
  },
  {
    key: "hidden-hanger",
    name: "행거 도어",
    alias: "히든 도어",
    how: "레일이 천장 속에 숨어 있습니다",
    lead: "레일은 천장 안으로, 보이는 것은 문뿐입니다.",
    art: "one",
    model3d: "hanger-hidden",
    features: [
      { icon: "hidden", title: "천장 홈 폭", value: "18", unit: "mm" },
      { icon: "height", title: "천장과 문 최소 간격", value: "4", unit: "mm" },
      { icon: "frame", title: "슬림 세로바", value: "17", unit: "mm" },
    ],
    motion: null,
    hiddenStructure: true,
    parts: [
      { icon: "rail", name: "매립형 상부 레일", role: "천장 홈 안에 묻혀 보이지 않습니다." },
      { icon: "roller", name: "행거·롤러", role: "문짝을 레일에 매달고 굴러가며 무게를 받습니다." },
      { icon: "bar", name: "슬림 세로바", role: "17mm 세로 프레임으로 문 테두리를 얇게 맞춥니다." },
      { icon: "guide", name: "하부 가이드", role: "바닥에서 문짝의 흔들림을 잡아 줍니다." },
    ],
    specs: [{ rows: [["문짝 하중", "60kg 이하"], ["문 폭", "600mm 이상"], ["천장 홈 폭", "18mm"], ["감속(댐핑)", draft("닫힐 때 감속")], ["문 두께", "40mm"], ["유리 두께", "8~11mm"]] }],
    install: null,
    conditions: ["천장에 홈을 내야 하므로, 천장 마감 전 시공 단계에서 결정해야 합니다.", "천장 속 레일 자리 확보가 필요합니다. 현장 조건은 상담으로 확인해 드립니다."],
    spaces: ["거실", "침실", "고급 주거", "대표실"],
    official: "Ghost Door",
    media: { video: "/media/sys-1-door.mp4", poster: "/media/sys-1-door.jpg" },
    pending: ["18 / 4 / 17mm 수치가 Ghost Door 수치인지 확인 중", "감속 여부 확인 중"],
  },
  {
    key: "folding",
    name: "폴딩 도어",
    alias: "접이식 도어",
    how: "접히면서 한쪽으로 모입니다",
    lead: "접히면서, 벽 하나가 통째로 열립니다.",
    art: "folding",
    model3d: "folding",
    features: [
      { icon: "split", title: "열림", value: "개구부 전체", unit: "가장 넓게" },
      { icon: "height", title: "문 높이", value: "3000", unit: "mm 이하" },
      { icon: "damping", title: "감속", value: "댐핑 롤러", unit: "센터형" },
    ],
    motion: {
      desc: ["문짝이 경첩으로 접히며 한쪽으로 모여, 벽 하나가 통째로 열립니다.", "센터형과 편심형은 문짝 폭이 달라 구분해서 골라야 합니다."],
      modes: [{ name: "센터형", desc: "레일이 문짝 가운데를 잡습니다." }, { name: "편심형", desc: "레일이 문짝 한쪽 끝을 잡습니다." }],
    },
    parts: [
      { icon: "rail", name: "상부 레일", role: "접히는 문짝이 매달려 달리는 레일입니다." },
      { icon: "roller", name: "댐핑 롤러", role: "센터형은 끝에서 속도를 줄여 줍니다." },
      { icon: "hinge", name: "접이 경첩", role: "이웃한 문짝을 이어 접히게 합니다." },
      { icon: "guide", name: "하부 가이드", role: "접히는 문짝이 바르게 움직이게 잡아 줍니다." },
    ],
    specs: [
      { form: "센터형", rows: [["문짝 하중", "40kg 이하"], ["문 높이", "3000mm 이하"], ["문짝 폭", "400~800mm"], ["감속(댐핑)", "댐핑 롤러"], ["설치 방식", "천장 노출 · 천장 매립"], ["문 두께", "40mm"], ["유리 두께", "8~11mm"]] },
      { form: "편심형", rows: [["문짝 하중", "40kg 이하"], ["문 높이", "3000mm 이하"], ["문짝 폭", "250~500mm"], ["설치 방식", "천장 노출 · 천장 매립"], ["문 두께", "40mm"], ["유리 두께", "8~11mm"]] },
    ],
    install: { modes: ["exposed", "recessed"] },
    spaces: ["거실과 베란다 사이", "드레스룸", "매장 전면", "대형 회의실"],
    official: "Center Folding · Eccentric Folding",
    pending: ["판매 방식(센터 / 편심) 결정 대기", "3D 설치 영상 없음"],
  },
  {
    key: "pivot",
    name: "피벗 도어(중앙)",
    alias: "중앙 회전문",
    how: "가운데 축을 중심으로 돌아 열립니다",
    lead: "가운데 축 하나로, 큰 문이 가볍게 돌아갑니다.",
    art: "pivot",
    model3d: "pivot",
    features: [
      { icon: "width", title: "문 폭", value: "1600", unit: "mm 이하" },
      { icon: "stop", title: "정지", value: "90°", unit: "열린 채 멈춤" },
      { icon: "damping", title: "감속", value: "닫힐 때", unit: "천천히" },
    ],
    motion: { desc: ["문 가운데의 위아래 축을 중심으로 큰 문짝이 돌아 열립니다.", "90°에서 멈추고, 닫힐 때는 속도를 줄여 조용히 닫힙니다."] },
    parts: [
      { icon: "pivot", name: "상부 피벗축", role: "천장 쪽에서 문짝의 회전축을 잡습니다." },
      { icon: "pivot", name: "하부 피벗축", role: "바닥 쪽에서 문짝 무게를 받으며 돕니다." },
      { icon: "stop", name: "90° 정지 장치", role: "문을 연 채로 90°에서 멈춰 둡니다." },
      { icon: "damper", name: "감속 장치", role: "닫힐 때 속도를 줄여 조용히 닫힙니다." },
    ],
    specs: [{ rows: [["문짝 하중", "80kg 이하"], ["문 폭", "600~1600mm"], ["감속(댐핑)", "닫힐 때 감속"], ["문 두께", "40mm"], ["유리 두께", "8~11mm"]] }],
    install: { modes: [], videoDoor: true },
    spaces: ["로비", "대형 거실", "사무실 입구", "쇼룸"],
    official: "Central Axis Door",
    media: { video: "/media/sys-folding-pivot.mp4", poster: "/media/sys-folding-pivot.jpg" },
    pending: ["편심 피벗 판매 여부 결정 대기 — 판매 시 '중앙 / 편심' 탭, 이름의 (중앙) 제거"],
  },
  {
    key: "swing",
    name: "여닫이 도어",
    alias: "스윙 도어",
    how: "한쪽 축으로 밀고 당겨 엽니다",
    lead: "슬라이딩과 같은 프로파일로, 여닫이 도어까지 맞춥니다.",
    art: "swing",
    model3d: "swing",
    features: [
      { icon: "frame", title: "프레임", value: "슬림", unit: "슬라이딩과 같은 프로파일" },
      { icon: "width", title: "문 폭", value: "300", unit: "mm 이상" },
      { icon: "magnet", title: "충돌 방지", value: "자석식", unit: "닫힐 때 잡아 줌" },
    ],
    motion: { desc: ["한쪽 힌지를 축으로 밀고 당겨 여닫습니다.", "욕실·방문처럼 슬라이딩을 넣기 어려운 곳도 같은 마감으로 맞춥니다."] },
    parts: [
      { icon: "hinge", name: "힌지", role: "문틀과 문짝을 잇는 회전축입니다." },
      { icon: "magnet", name: "자석식 충돌 방지 장치", role: "닫힐 때 문이 문틀에 부딪히지 않게 잡아 줍니다." },
      { icon: "frame", name: "프레임", role: "슬라이딩 도어와 같은 슬림 프로파일입니다." },
      { icon: "handle", name: "손잡이 자리", role: "프레임에 손잡이를 다는 자리입니다." },
    ],
    specs: [{ rows: [["문짝 하중", "80kg 이하"], ["문 폭", "300mm 이상"], ["감속(댐핑)", "감속 없음 · 자석식 충돌 방지"], ["설치 방식", "문틀 설치"], ["문 두께", "40mm"], ["유리 두께", "8~11mm"]] }],
    install: { modes: ["frame"] },
    spaces: ["욕실", "방문", "드레스룸", "파우더룸"],
    official: "Swing Door Set (A60)",
    media: { video: "/media/sys-swing.mp4", poster: "/media/sys-swing.jpg" },
    pending: ["욕실 사용 여부 · 문틀 포함 여부 확인 중", "3D 설치 영상 없음"],
  },
];

export const getDoor = (k: string) => doors.find((d) => d.key === k);
export const mainDoor = doors[0];
/** 적용 공간 시안용 임시 사진 (사용 허락 전) */
export const SPACE_PHOTOS = ["/media/de/scene-0.jpg", "/media/de/scene-1.jpg", "/media/de/scene-2.jpg", "/media/de/scene-3.jpg", "/media/de/scene-4.jpg", "/media/de/scene-5.jpg", "/media/de/scene-6.jpg"];
