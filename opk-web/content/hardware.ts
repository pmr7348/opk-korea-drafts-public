/**
 * OPK Perfect System 하드웨어 구성 — 도어 종류마다 들어가는 하드웨어가 다름 (2026-10 대곤님 피드백).
 * 부품 이름 · 설명은 사내 "하드웨어 명칭" 시트 기준. 실제 품번 · 사양 · 도어별 구성은 본사 확정 후 업데이트.
 */
export type HardwareGroup = "common" | "synchro" | "pocket" | "hidden" | "swing" | "pivot" | "folding";

export type Hardware = {
  slug: string;
  name: string;
  en: string;
  desc: string;
  group: HardwareGroup;
  /** 적용 도어 (products.ts slug) */
  doors: string[];
};

export const HARDWARE_GROUPS: { id: HardwareGroup; title: string; desc: string }[] = [
  { id: "common", title: "슬라이딩 공통 구동부", desc: "슬라이딩 계열 도어에 공통으로 들어가는 기본 하드웨어" },
  { id: "synchro", title: "연동 · 양개 전용", desc: "여러 문짝을 함께 움직이게 하는 하드웨어" },
  { id: "pocket", title: "포켓 도어 전용", desc: "문이 벽 속으로 들어가는 구조를 만드는 하드웨어" },
  { id: "hidden", title: "행거 · 히든 도어 전용", desc: "레일과 하드웨어를 감추고 안전하게 잡아 주는 하드웨어" },
  { id: "swing", title: "여닫이 전용", desc: "문을 밀고 당겨 여닫는 회전 하드웨어" },
  { id: "pivot", title: "피벗 도어 전용", desc: "문 가운데 회전축을 만드는 하드웨어" },
  { id: "folding", title: "폴딩 도어 전용", desc: "문짝을 접어 모으는 하드웨어" },
];

const SLIDING = ["perfect-sliding", "2-doors", "synchro", "pocket", "hanger-hidden"];

export const hardware: Hardware[] = [
  { slug: "top-rail", name: "상부 레일", en: "Top rail", desc: "롤러가 주행하는 알루미늄 레일입니다. 문짝의 무게를 받습니다.", group: "common", doors: [...SLIDING, "folding"] },
  { slug: "roller", name: "롤러(호차)", en: "Roller / Carrier", desc: "레일 안을 굴러 문짝을 움직이는 바퀴 어셈블리입니다.", group: "common", doors: [...SLIDING, "folding"] },
  { slug: "hanger-box", name: "행거박스", en: "Hanger box", desc: "문짝을 상부 레일의 롤러와 결합하는 부품입니다.", group: "common", doors: SLIDING },
  { slug: "damper", name: "댐퍼", en: "Soft-close damper", desc: "문이 끝에서 천천히 멈추도록 감속합니다.", group: "common", doors: ["2-doors", "synchro", "folding"] }, // 감속이 확인된 도어만(D3). 원래 값: [...SLIDING, "folding"] — perfect-sliding · pocket · hanger-hidden 감속 확인 중
  { slug: "stopper", name: "스토퍼", en: "Stopper", desc: "문짝이 최대로 이동하는 위치를 정합니다.", group: "common", doors: [...SLIDING, "folding"] },
  { slug: "floor-guide", name: "하부 가이드", en: "Floor guide", desc: "바닥에서 문짝의 좌우 흔들림을 잡아 줍니다.", group: "common", doors: [...SLIDING, "folding"] },
  { slug: "synchro-belt", name: "연동 벨트", en: "Synchro belt", desc: "여러 문짝을 함께 움직이게 하는 고무·타이밍 벨트입니다.", group: "synchro", doors: ["perfect-sliding", "2-doors"] },
  { slug: "belt-clamp", name: "벨트 클램프", en: "Belt clamp", desc: "연동 벨트 끝을 문짝에 고정합니다.", group: "synchro", doors: ["perfect-sliding", "2-doors"] },
  { slug: "jig", name: "시공 지그", en: "Install jig", desc: "벨트 커팅·위치 잡기를 돕는 시공 보조 도구입니다.", group: "synchro", doors: ["perfect-sliding", "2-doors"] },
  { slug: "synchro-wire", name: "동시 연동 와이어", en: "Synchro wire", desc: "양쪽 문이 가운데에서 함께 열리도록 연결합니다.", group: "synchro", doors: ["synchro"] },
  { slug: "pocket-frame", name: "포켓 프레임", en: "Pocket frame", desc: "문이 들어가는 벽 내부 구조입니다.", group: "pocket", doors: ["pocket"] },
  { slug: "rail-support", name: "레일 서포트", en: "Rail support", desc: "포켓 안의 상부 레일을 지지합니다.", group: "pocket", doors: ["pocket"] },
  { slug: "rail-cover", name: "레일 커버", en: "Rail cover", desc: "행거와 레일을 가려 하드웨어가 보이지 않게 합니다.", group: "hidden", doors: ["hanger-hidden"] },
  { slug: "anti-lift", name: "안티리프트 클립", en: "Anti-lift clip", desc: "문짝이 레일에서 들리는 것을 막습니다.", group: "hidden", doors: ["hanger-hidden", "pocket"] },
  { slug: "safety-stopper", name: "세이프티 스토퍼", en: "Safety stopper", desc: "롤러가 레일 끝을 벗어나는 것을 막습니다.", group: "hidden", doors: ["hanger-hidden", "pocket"] },
  { slug: "hinge", name: "숨김 힌지", en: "Concealed hinge", desc: "문틀과 문짝을 연결하는 회전축입니다. 밖에서 보이지 않습니다.", group: "swing", doors: ["swing"] },
  { slug: "hydraulic-hinge", name: "유압 힌지", en: "Hydraulic hinge", desc: "힌지에 도어클로저·댐퍼 기능을 더한 부품입니다.", group: "swing", doors: ["swing"] },
  { slug: "pivot", name: "상부 · 하부 피벗", en: "Top / bottom pivot", desc: "문 위아래에서 회전축을 만듭니다.", group: "pivot", doors: ["pivot"] },
  { slug: "magnet-block", name: "마그넷 블록", en: "Magnet block", desc: "닫힐 때 문이 고정되는 위치와 속도를 잡아 줍니다.", group: "pivot", doors: ["pivot"] },
  { slug: "folding-hinge", name: "폴딩 힌지", en: "Folding hinge", desc: "이웃한 문짝을 연결해 접히게 합니다.", group: "folding", doors: ["folding"] },
  { slug: "swing-arm", name: "스윙암", en: "Swing arm", desc: "고정부 쪽 문짝의 방향을 조절합니다.", group: "folding", doors: ["folding"] },
];

export const hardwareFor = (doorSlug: string) => hardware.filter((h) => h.doors.includes(doorSlug));
