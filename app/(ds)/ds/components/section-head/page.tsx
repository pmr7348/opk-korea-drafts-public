import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "구간 머리" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Section head", title: "구간 머리", desc: "구간을 여는 제목 줄이에요. 제목은 1 ~ 2칸, 설명은 3칸, 버튼과 토글은 4칸에 놓아요.",
  where: "서브 페이지의 모든 구간",
  base: "/ds/components/section-head", spec: "section-head", specDate: DATE,
  anatomy: { demo: "head-anatomy", parts: [
    { n: 1, name: "제목", en: "h2", desc: "PC 26 ~ 42px(화면 폭 2.3%) 굵게. 1 ~ 2칸" },
    { n: 2, name: "설명", en: "sg-sec-note", desc: "16px 보조 글(fg-neutral-subtle), 줄 높이 1.65. 3칸" },
    { n: 3, name: "버튼 / 토글", en: "sg-sec-link", desc: "두 칸 버튼, 아침 / 저녁 토글. 4칸 오른쪽(토글이 있으면 3 ~ 4칸)" },
  ] },
  properties: [
    { id: "variants", title: "조합", demo: "head-variants", demoLabel: "제목만 / 제목 + 설명 / 제목 + 버튼 / 제목 + 버튼 + 아침과 저녁", table: { head: ["조합", "쓰는 곳"], rows: [
      ["제목만", "자주 묻는 질문처럼 제목이 모든 것을 말할 때"],
      ["제목 + 설명", "대부분 — 무엇을 볼 수 있는지 한 줄"],
      ["제목 + 버튼", "그 구간의 전체 페이지로 갈 때(○○ 모두 보기)"],
      ["+ 아침 / 저녁", "문 디자인 카드 구간"],
    ] } },
    { id: "state", title: "상태 state", text: "구간 머리는 누르는 부품이 아니에요. 구간이 화면에 들어오면 제목 줄이 아래(110%, 2도 기울임)에서 1.15초에 걸쳐 올라오고, 둘째 줄은 0.13초 늦게 따라와요. 누르는 것은 오른쪽 버튼뿐이라 올림과 초점은 버튼 규칙 그대로예요.", demo: "section-head-states", demoLabel: "들어오기 전 / 나타남 / 버튼 올림 / 버튼 초점", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본 (나타남)", "제목, 설명, 버튼이 제자리. 구간이 15% 넘게 보이면 .in 이 붙어 이 모양이 돼요"],
      ["들어오기 전", "제목 줄이 칸 아래로 숨어 있음(overflow hidden). 설명과 버튼은 그대로 보여요"],
      ["올림 hover", "제목과 설명은 그대로. 버튼만 채움 면이 차오르며 색이 뒤집혀요(0.45초)"],
      ["초점 focus", "버튼에 2px 잉크 테두리, 3px 띄움"],
      ["누름 active", "버튼 올림과 같은 모양"],
      ["움직임 줄이기", "처음부터 제자리에 보임(옮겨 오지 않음)"],
      ["사용 안 함", "없음 — 누르는 부품이 아니에요. 버튼이 필요 없으면 「제목 + 설명」 조합을 써요"],
    ] } },
    { id: "responsive", title: "폭 / 놓는 법", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "제목 1 ~ 2칸 / 설명 3칸 / 버튼 4칸, 아래 끝 맞춤"],
      ["900px 이하", "제목 → 설명 → 버튼 세로로"],
    ] } },
  ],
  guidelines: [
    { id: "note", title: "설명은 한 줄", dodont: [
      { ok: true, title: "볼 것을 알려 주기", text: "달고 나서 아쉬울 수 있는 점부터 적었어요", demo: "section-head-do-note", h: 140 },
      { ok: false, title: "제목 되풀이", text: "제목과 같은 말을 설명에 다시 쓰지 않아요.", demo: "section-head-dont-repeat", h: 140 },
    ] },
    { id: "korean", title: "한글 제목", text: "영문은 위의 작은 라벨로만 써요.", dodont: [
      { ok: true, title: "한글 제목", text: "「부품 구성」처럼 무엇이 있는지 바로 읽혀요.", demo: "section-head-do-korean", h: 140 },
      { ok: false, title: "영문만 제목으로", text: "FOUR PARTS 만 두면 한국어 사용자가 한 번 더 풀어 읽어야 해요.", demo: "section-head-dont-english", h: 140 },
    ] },
  ],
  specParts: { head: "머리", title: "1 제목", note: "2 설명" },
  a11y: [
    ["제목", "h2 — 페이지 제목(h1) 아래 구간 순서대로"],
    ["대비", "제목 18.9:1, 설명 6.6:1"],
  ],
}} />;
}
