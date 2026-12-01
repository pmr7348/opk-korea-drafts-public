import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "숫자 카드" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Stats", title: "숫자 카드", desc: "큰 숫자와 작은 단위, 그 숫자가 고객에게 왜 좋은지 한 줄로 된 묶음이에요. 4칸에 하나씩 놓고 위에 잉크 선을 그어요.",
  where: "브랜드 OPK 이야기 / 회사 / 끝까지 책임, 엔터프라이즈",
  base: "/ds/components/stats", spec: "stats", specDate: DATE,
  anatomy: { demo: "stats-anatomy", parts: [
    { n: 1, name: "라벨", en: "sg-stat-l", desc: "무엇의 숫자인지(13px, fg-neutral-faint)" },
    { n: 2, name: "숫자", en: "sg-stat-v", desc: "Satoshi 400, PC 36 ~ 60px. 정수면 화면에 들어올 때 세어 올라감" },
    { n: 3, name: "단위", en: "small", desc: "14px 굵게(년, 명+, ㎡, 건)" },
    { n: 4, name: "한 줄 뜻", en: "sg-stat-s", desc: "13px, 줄 높이 1.65 — 그래서 고객에게 무엇이 좋은지" },
    { n: 5, name: "위 선", en: "ul", desc: "1px 잉크(stroke-neutral-strong)" },
  ] },
  properties: [
    { id: "value", title: "숫자 종류", demo: "stats", demoLabel: "숫자로 보는 OPK 본사", table: { head: ["값", "모양"], rows: [
      ["정수(7, 50)", "화면에 들어오면 0부터 세어 올라감(1.2 ~ 1.8초)"],
      ["글이 섞인 값(약 1,000)", "세지 않고 그대로"],
      ["한글 값(맞춤)", "작은 굵은 글(sg-stat-v.t)"],
    ] } },
    { id: "state", title: "상태 state", text: "숫자 카드는 누르는 부품이 아니에요. 쉼표 없는 정수 값은 칸이 화면에 60% 넘게 들어온 순간 한 번, 0부터 세어 올라가요(두 자리까지 1.2초, 세 자리부터 1.8초, 끝에서 느려짐). 글이 섞인 값과 한글 값은 처음부터 끝 모양이에요.", demo: "stats-states", demoLabel: "세기 전 / 세는 중 / 끝 / 글이 섞인 값 / 한글 값", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본 (끝)", "최종 숫자 + 단위 + 한 줄 뜻"],
      ["세기 전", "숫자 칸에 0 — 정수 값이 아직 화면에 들어오지 않았을 때"],
      ["세는 중", "0부터 최종 숫자까지(1.2 ~ 1.8초). 화면 읽기는 처음부터 최종 숫자(sr-only)"],
      ["글이 섞인 값", "「약 1,000」, 「1,000」처럼 글이나 쉼표가 섞이면 세지 않고 그대로(쉼표 없는 정수만 셈)"],
      ["한글 값", "「파주」처럼 한글이면 작은 굵은 글(sg-stat-v.t, 500)"],
      ["올림 / 초점 / 누름", "없음 — 링크가 없어 바뀌지 않아요"],
      ["움직임 줄이기", "처음부터 최종 숫자"],
      ["사용 안 함", "없음 — 누르는 부품이 아니에요"],
    ] } },
    { id: "layout", title: "폭 / 놓는 법", text: "4칸 격자(.g4)에 한 칸씩, 묶음 위에 1px 잉크 선, 아래에 1px 연한 선을 그어요. 숫자 크기는 화면 폭을 따라 바뀌어요.", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "4칸, 칸 폭 281px, 숫자 51px(1440 기준). 칸 위 여백 22px, 줄 사이 36px"],
      ["폰 390", "2칸, 칸 폭 175px, 숫자 31px"],
    ] } },
  ],
  guidelines: [
    { id: "meaning", title: "숫자마다 뜻 한 줄", dodont: [
      { ok: true, title: "고객에게 좋은 점", text: "7년 → 모델이 바뀌어도 7년 동안 같은 부품을 구할 수 있어요.", demo: "stats-do-meaning", h: 200 },
      { ok: false, title: "숫자만", text: "50,000㎡ 만 두면 그래서 무엇이 좋은지 알 수 없어요.", demo: "stats-dont-number", h: 160 },
    ] },
    { id: "source", title: "근거 있는 숫자만", text: "출처를 댈 수 없는 숫자는 쓰지 않아요. 정해지지 않은 값은 가 데이터로 기록해요(docs/placeholder-data)." },
    { id: "fit", title: "칸을 넘지 않게", text: "큰 숫자가 칸을 넘으면 크기 상한을 낮추거나 「약 1,000」처럼 줄여 써요(11-24 V10: 100,000 회).", dodont: [
      { ok: true, title: "칸 안에 들어오는 숫자", text: "약 1,000건, 1,000명+ 처럼 짧게 써요.", demo: "stats-do-fit", h: 160 },
      { ok: false, title: "칸을 넘는 긴 숫자", text: "자릿수가 많으면 숫자가 옆 칸으로 넘쳐 겹쳐요.", demo: "stats-dont-overflow", h: 160 },
    ] },
  ],
  specParts: { list: "5 위 선", cell: "칸", label: "1 라벨", value: "2 숫자", unit: "3 단위", sub: "4 한 줄 뜻" },
  a11y: [
    ["세어 올라가기", "화면에 들어오면 0부터 세어 올라가요(화면 읽기는 최종 숫자). 움직임 줄이기 설정이면 바로 최종 숫자"],
    ["대비", "숫자 18.9:1, 라벨과 뜻 4.9:1"],
  ],
  findings: [
    { title: "11-24 고침: 화면 읽기는 최종 숫자", text: "세는 숫자는 aria-hidden 으로 숨기고, 최종 숫자를 화면에 보이지 않는 글(sr-only)로 함께 둬요(GCount). 이제 화면 읽기는 처음부터 「7년」 으로 읽어요." },
  ],
}} />;
}
