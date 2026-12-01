import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "아침 / 저녁" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Day and evening", title: "아침 / 저녁", desc: "문 사진을 아침과 저녁으로 바꿔 보는 토글이에요. 한 곳에서 고르면 사이트의 모든 토글과 사진이 함께 바뀌고, 다음에 와도 기억해요.",
  seed: "ChipTabs (두 개짜리)", where: "홈 공간마다, 문 고르기, 방식 / 공간 / 느낌 / 디자인 상세의 디자인 목록",
  base: "/ds/components/day-eve", spec: "day-eve", specDate: DATE,
  anatomy: { demo: "dayeve-anatomy", parts: [
    { n: 1, name: "토글", en: "DayEveToggle", desc: "칩 탭 두 개. 구간 머리 오른쪽(폰은 제목 아래)" },
    { n: 2, name: "낮 사진", en: "img", desc: "기본 사진" },
    { n: 3, name: "저녁 사진", en: "img.de-eve", desc: "같은 문, 같은 구도, 조명만 저녁. 낮 사진 위에 겹침" },
  ] },
  properties: [
    { id: "state", title: "상태 state", text: "토글은 칩 탭 두 개예요. 고른 쪽은 잉크 바탕 흰 글, 고르지 않은 쪽에 올리면 연한 회색(bg-neutral-weak-alpha-pressed)이 깔려요. 저녁을 고르면 같은 구간의 사진 위로 저녁 사진이 0.6초에 걸쳐 겹쳐 나타나요.", demo: "day-eve-states", demoLabel: "토글: 아침 고름 / 저녁 고름 / 올림 / 초점 / 누름, 사진: 아침 / 저녁", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "아침 고름. 낮 사진만, 저녁 사진은 아직 받지 않음"],
      ["올림 hover", "고르지 않은 탭에 연한 회색 바탕. 고른 탭은 진한 잉크(bg-neutral-solid-pressed). 터치 화면에는 없음"],
      ["초점 focus", "탭 바깥 2px 잉크 테두리, 2px 띄움(Tab, 좌우 화살표로 옮김)"],
      ["누름 active", "올림과 같은 바탕 + 탭이 살짝 작아짐(SEED feedback scale)"],
      ["고름 (저녁)", "저녁 탭이 잉크. 저녁 사진을 처음 이때 받아 낮 사진 위에 겹침(0.6초). 사이트의 다른 토글과 사진도 함께 바뀜"],
      ["기억", "localStorage opk-time — 다른 탭과 다음 방문에도 같은 값"],
      ["사용 안 함", "없음 — 저녁 사진이 없는 구간에는 토글을 아예 두지 않아요"],
    ] } },
    { id: "photos", title: "저녁 사진", text: "디자인 32장과 공간 6장. 낮 사진을 원본으로 조명만 저녁으로 바꿔 만들었어요(실내등 2700K, 창밖 해 진 뒤). 목록은 content/evening.ts." },
    { id: "layout", title: "폭 / 놓는 법", text: "토글은 118 × 44px(탭 하나 56 × 44px)로 폭과 상관없이 같아요. 구간 머리의 버튼 왼쪽에 붙여요.", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "구간 머리 3 ~ 4칸 오른쪽 끝, 버튼과 16px 사이"],
      ["폰 390", "제목 아래 20px, 왼쪽 정렬. 버튼과 한 줄에 못 들어가면 줄을 바꿈"],
    ] } },
  ],
  guidelines: [
    { id: "pair", title: "같은 문의 짝", dodont: [
      { ok: true, title: "낮 사진에서 조명만", text: "문 모양, 구도, 가구는 그대로여야 아침과 저녁을 비교할 수 있어요.", demo: "day-eve-do-pair", h: 260 },
      { ok: false, title: "다른 사진을 저녁으로", text: "문이 다른 사진을 저녁으로 쓰면 고객이 다른 디자인으로 오해해요.", demo: "day-eve-dont-other", h: 260 },
    ] },
    { id: "all", title: "구간의 카드는 모두 저녁 사진", text: "토글이 있는 구간의 카드는 모두 저녁 사진이 있어야 해요. SubCards 는 저녁 사진이 있는 문 카드일 때만 토글을 붙여요.", dodont: [
      { ok: true, title: "문 디자인 카드 구간", text: "카드마다 저녁 사진이 있어 토글을 누르면 모두 바뀌어요.", demo: "day-eve-do-all", h: 420 },
      { ok: false, title: "저녁 사진이 없는 구간에 토글", text: "「다섯 단계」 처럼 저녁 사진이 없는 카드에 토글을 두면 눌러도 아무것도 바뀌지 않아요.", demo: "day-eve-dont-mixed", h: 420 },
    ] },
  ],
  specParts: { day: "2 낮 사진", eve: "3 저녁 사진" },
  a11y: [
    ["역할", "칩 탭(tablist / tab) — 「사진 시간」 이름"],
    ["사진", "저녁 사진은 alt=\"\"(낮 사진과 같은 내용)"],
    ["움직임 줄이기", "겹침 전환 없이 바로 바뀜"],
  ],
}} />;
}
