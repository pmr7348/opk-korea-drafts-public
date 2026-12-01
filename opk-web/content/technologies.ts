import { SHOW_DRAFT } from "./draft";

export type Tech = {
  slug: string;
  no: string;
  name: string;
  en: string;
  lead: string;
  body: string[];
  stats: { label: string; value: string; unit?: string; pending?: boolean }[];
  before: string;
  after: string;
  pending?: string;
};

export const technologies: Tech[] = [
  {
    slug: "no-floor-rail",
    no: "01",
    name: "바닥 레일 없음",
    en: "Rail-free floor",
    lead: "문을 위에서 매달아, 바닥에 걸리는 레일이 없습니다.",
    body: [
      "상부 레일이 문짝의 무게를 모두 받습니다. 바닥에는 작은 핀형 가이드만 고정해 흔들림을 잡습니다.",
      "현관에서 신발이나 청소기가 걸리지 않고, 바닥재를 끊김 없이 이어 시공할 수 있습니다.",
    ],
    stats: [
      { label: "바닥 틈", value: "4~10", unit: "mm" },
      { label: "하부 가이드", value: "핀형" },
      { label: "하중 지지", value: "상부" },
    ],
    before: "바닥에 레일이 돌출되어 걸림 · 청소 불편",
    after: "바닥 레일 없음 · 핀 가이드만 고정",
    pending: "\"완전 무레일\" 표현은 쓰지 않습니다. 바닥 핀 가이드가 있기 때문입니다.",
  },
  {
    slug: "soft-closing",
    no: "02",
    name: "양방향 소프트클로징",
    en: "Two-way soft close",
    lead: "열 때도, 닫을 때도 끝에서 스스로 천천히 멈춥니다.",
    body: [
      "양쪽 끝에 댐퍼가 있어 세게 밀어도 부딪히지 않고 조용히 멈춥니다.",
      "양방향 감속은 2연동 슬라이딩 도어와 양개 슬라이딩 도어(일반형)에 있습니다. 감속 방식은 도어별로 다릅니다.",
      ...(SHOW_DRAFT ? ["소프트 스타트로 처음 밀 때 드는 힘이 약 절반으로 줄어듭니다."] : []), // 가데이터 · D8 근거 확인 전
    ],
    stats: [
      { label: "감속", value: "양방향" },
      { label: "미는 힘", value: "약 ½", pending: true },
      { label: "충격음", value: "없음", pending: true },
    ],
    before: "한쪽 댐퍼 · 반대쪽은 충돌",
    after: SHOW_DRAFT ? "양쪽 모두 감속 정지 · 소프트 스타트" : "양쪽 모두 감속 정지", // 소프트 스타트: D8 근거 확인 전
  },
  {
    slug: "concealed",
    no: "03",
    name: "숨김 하드웨어",
    en: "Invisible hardware",
    lead: "레일은 천장 속으로, 하드웨어는 보이지 않게. 문만 움직이는 것처럼 보입니다.",
    body: [
      "상부 레일을 천장에 매립하면 문 위에 레일이 보이지 않습니다. 롤러·댐퍼 같은 하드웨어도 밖으로 드러나지 않습니다.",
      "행거 도어(히든 도어)와 숨김 힌지 여닫이 도어까지, 하드웨어가 보이지 않는 깔끔한 마감을 만듭니다.",
    ],
    stats: [
      { label: "레일 설치", value: "천장 매립" },
      { label: "하드웨어 노출", value: "없음" },
      { label: "바닥 레일", value: "없음" },
    ],
    before: "레일 박스 · 하드웨어 노출",
    after: "천장 매립 · 하드웨어 비노출",
  },
  {
    slug: "easy-install",
    no: "04",
    name: "쉬운 시공",
    en: "Install kit",
    lead: "조립 키트와 지그로, 바닥 매립 공사 없이 후시공합니다.",
    body: [
      "부품이 키트 단위로 묶여 오고, 전용 지그로 위치를 잡습니다.",
      "바닥 매립이 필요 없어 입주 후 리모델링 현장에도 바로 시공할 수 있습니다.",
    ],
    stats: [
      { label: "구성", value: "조립 키트" },
      { label: "위치 잡기", value: "전용 지그" },
      { label: "후시공", value: "가능" },
    ],
    before: "바닥 매립 · 마감 공사 필요",
    after: "바닥 매립 없이 조립 · 후시공",
  },
];

export const getTech = (slug: string) => technologies.find((t) => t.slug === slug);
