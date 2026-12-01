import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "3D 열림 카드" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Door motion card", title: "3D 열림 카드", desc: "문 사진 카드에 올리면 그 문의 여는 방식대로 3D 영상이 나와 문이 열려요. 사진이 있는 모든 문 카드가 같은 동작을 해요.",
  where: "홈 공간마다, /doors, 방식 / 공간 / 느낌 / 디자인 상세, 문 고르기, 비교",
  base: "/ds/components/door-card", spec: "door-card", specDate: DATE,
  anatomy: { demo: "doorcard-anatomy", parts: [
    { n: 1, name: "사진", en: "img", desc: "기본 카드의 사진" },
    { n: 2, name: "3D 영상", en: "cm-video", desc: "그 방식의 영상(8가지). 평소 투명, 재생하면 0.4초에 걸쳐 나타남" },
    { n: 3, name: "3D 표시", en: "cm-note", desc: "재생 중에만 「3D 연출 / ○○ 여는 모습」(폰은 「3D 연출」). AI 연출 표시는 그동안 숨김" },
  ] },
  properties: [
    { id: "state", title: "상태 state", text: "PC 는 카드에 올리거나 키보드 초점이 오면 그 방식의 3D 영상이 0.4초에 걸쳐 사진 위로 나타나 처음부터 반복 재생돼요. 그동안 오른쪽 아래 표시가 「AI 연출 이미지」에서 「3D 연출 / ○○ 여는 모습」으로 바뀌어요. 아래 재생 장면은 영상 첫 화면으로 고정했어요.", demo: "door-card-states", demoLabel: "기본 / 올림(재생) / 초점(재생)", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "사진만, 영상은 받지 않음(preload none). 「AI 연출 이미지」 표시"],
      ["올림 hover", "PC: 3D 영상이 0.4초에 나타나 처음부터 반복(0.9배 속도), 표시가 「3D 연출 / ○○ 여는 모습」으로. 떼면 멈추고 사진으로"],
      ["초점 focus", "올림과 같은 재생 + 카드에 2px 잉크 테두리(focusin). 초점이 나가면 멈춤"],
      ["누름 active", "따로 정하지 않음 — 누르면 디자인 상세로 이동"],
      ["재생 (폰)", "사진 왼쪽 아래 ▶ 버튼(36px, 누르는 곳 44px)을 눌렀을 때만 재생, 버튼은 ■. 다시 누르거나 화면 밖으로 나가면 사진으로(11-25)"],
      ["움직임 줄이기", "영상과 3D 표시를 그리지 않음 — 사진만"],
      ["사용 안 함", "없음 — 영상이 없는 방식은 CardMotion 을 붙이지 않아 일반 카드로 보여요"],
    ] } },
    { id: "videos", title: "영상", text: "Blender로 만든 방식별 영상 8개(퍼펙트 슬라이딩, 2연동, 양개, 포켓, 행거, 폴딩, 피벗, 여닫이)를 모든 카드가 함께 써요. 회색 빈 방, 검정 프레임이에요." },
    { id: "layout", title: "폭 / 놓는 법", text: "영상은 사진과 같은 크기로 사진 위에 겹쳐요(inset 0, object-fit cover). 카드 놓는 법은 카드와 같아요.", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "올리면 재생. 표시 글 「3D 연출 / ○○ 여는 모습」"],
      ["폰 390 (터치)", "▶ 버튼으로만 재생. 표시 글은 「3D 연출」 만(600px 이하)"],
    ] } },
  ],
  guidelines: [
    { id: "everywhere", title: "문 사진이면 어디서나 같은 동작", text: "같은 문 사진은 어느 페이지에서나 올리면 열려야 해요. 새 문 카드를 만들면 motion 을 꼭 넣어요." },
    { id: "auto", title: "저절로 재생하지 않기", dodont: [
      { ok: true, title: "PC는 올린 카드만", text: "고객이 보고 싶은 카드만 움직여요.", demo: "door-card-do-hover", h: 420 },
      { ok: false, title: "목록 전체 자동 재생", text: "한 화면에서 여러 영상이 저절로 움직이면 사진을 비교할 수 없고 무거워요.", demo: "door-card-dont-auto", h: 420 },
    ] },
    { id: "label", title: "표시 바꾸기", dodont: [
      { ok: true, title: "재생 중에는 「3D 연출」", text: "지금 보이는 것이 사진인지 영상인지 늘 맞게 적어요.", demo: "door-card-do-label", h: 420 },
      { ok: false, title: "영상 위에 「AI 연출 이미지」", text: "3D 영상을 AI 사진으로 잘못 알려요.", demo: "door-card-dont-label", h: 420 },
    ] },
  ],
  specParts: { video: "2 3D 영상", "ai-note": "AI 연출 표시", "3d-note": "3 3D 표시" },
  a11y: [
    ["영상", "aria-hidden, 소리 없음 — 꾸밈이라 화면 읽기는 건너뛰어요"],
    ["키보드", "카드에 초점이 오면 재생(focusin)"],
    ["움직임 줄이기", "prefers-reduced-motion 이면 재생하지 않아요"],
    ["데이터", "재생할 때만 영상을 받아요(150 ~ 220KB)"],
  ],
}} />;
}
