import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "안내 상자" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Callout", title: "안내 상자", desc: "폼 위나 아래에서 꼭 알아야 할 것을 알리는 상자예요. 오류 요약은 빨강, 일반 안내는 회색이에요.",
  seed: "Callout (tone critical / neutral)", where: "상담 신청과 파트너 문의의 오류 요약, 안내",
  base: "/ds/components/callout", spec: "callout", specDate: DATE,
  anatomy: { demo: "callout-anatomy", parts: [
    { n: 1, name: "상자", en: "root", desc: "직각, 안쪽 14px, 연한 바탕(critical 빨강 / neutral 회색)" },
    { n: 2, name: "글", en: "description", desc: "무엇이 문제고 어떻게 하면 되는지 한두 문장" },
  ] },
  properties: [
    { id: "tone", title: "종류", demo: "callout", demoLabel: "critical / neutral", table: { head: ["tone", "바탕", "쓰는 곳"], rows: [
      ["critical", "bg-critical-weak #fdf0f0", "제출했는데 빠진 칸이 있을 때(role=alert)"],
      ["neutral", "bg-neutral-weak #f3f4f5", "비용, 절차 같은 안내"],
    ] } },
    { id: "state", title: "상태 state", text: "안내 상자는 누르는 부품이 아니라 올림, 초점, 누름에 바뀌는 것이 없어요. 바뀌는 것은 나타나고 사라지는 때예요. 오류 요약(critical)은 보내기를 눌렀을 때 빠진 칸이 있으면 나타나고, 칸을 고칠 때마다 개수가 줄다가 모두 고치면 사라져요.", demo: "callout-states", demoLabel: "보내기 전 / 보낸 뒤 빠진 칸 / 하나 고친 뒤 / 모두 고친 뒤", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "neutral 안내는 늘 보임. critical 오류 요약은 없음"],
      ["올림 hover", "없음 — 누르는 부품이 아니에요"],
      ["초점 focus", "없음 — 초점은 첫 빈 칸으로 가요(상자에는 가지 않음)"],
      ["누름 active", "없음"],
      ["오류 (보낸 뒤 빠진 칸)", "보내기 위에 빨간 상자가 나타나고 role=alert 로 바로 읽힘. 「입력이 빠진 칸이 n개 있어요」"],
      ["고치는 중", "칸을 채울 때마다 n 이 바로 줄어요(다시 보내지 않아도). 0 이 되면 상자가 사라져요"],
      ["사용 안 함", "없음 — 누르는 부품이 아니에요. 알릴 것이 없으면 상자를 그리지 않아요"],
    ] } },
    { id: "width", title: "폭 / 놓는 법", text: "상자는 놓인 폼 칸의 폭을 꽉 채우고, 글이 길면 줄을 바꿔 높이가 늘어요. 폰(390)에서도 같은 규칙이라 여백 안쪽 전체 폭이에요.", table: { head: ["놓는 곳", "규칙"], rows: [
      ["오류 요약", "폼 마지막 칸 아래, 보내기 버튼 바로 위. 위 간격 32px, 버튼과 20px(파트너 문의)"],
      ["일반 안내", "안내할 칸 묶음 위. 폼과 같은 폭"],
      ["단계형 폼(상담 신청)", "폼 맨 아래(04 단계 뒤). 보내기는 오른쪽 내 신청 상자에 있어 PC 에서는 옆, 폰에서는 바로 아래"],
    ] } },
  ],
  guidelines: [
    { id: "what", title: "몇 개, 어디를", dodont: [
      { ok: true, title: "고칠 것을 세어서", text: "입력이 빠진 칸이 2개 있어요. 빨간 칸을 채워 주세요.", demo: "callout-do-count", h: 90 },
      { ok: false, title: "막연한 오류", text: "오류가 발생했습니다 는 무엇을 해야 할지 알려 주지 않아요.", demo: "callout-dont-vague", h: 90 },
    ] },
    { id: "where", title: "놓는 곳", text: "오류 요약은 제출 버튼 바로 위(눌렀을 때 보이는 곳)에 두고, 칸마다 빨간 경계와 오류 문구를 함께 보여 줘요.", dodont: [
      { ok: true, title: "버튼 바로 위, 칸에도 오류", text: "누른 자리에서 바로 보이고, 빠진 칸에도 고치는 법이 붙어 있어요.", demo: "callout-do-near", h: 260 },
      { ok: false, title: "폼 맨 위에만", text: "버튼을 누른 자리에서 안 보이고, 어느 칸이 빠졌는지도 알 수 없어요.", demo: "callout-dont-far", h: 300 },
    ] },
  ],
  specParts: { box: "1, 2 상자와 글" },
  specGroups: [{ key: "tone=critical", title: "critical" }, { key: "tone=neutral", title: "neutral" }],
  a11y: [
    ["오류", "role=alert — 제출하자마자 화면 읽기가 읽어요"],
    ["대비", "잉크 글 / 연한 바탕 17 ~ 18:1"],
  ],
  findings: [
    { title: "11-24 고침: 글 16px", text: "사이트 body 기본 글(17px)을 물려받던 것을 본문 16px(text-body)로 정했어요(custom-registry T18). body 17px 자체는 토큰(16px)과 1px 어긋나 따로 정할 거리예요." },
    { title: "11-26 고침: 안쪽 글은 14px", text: "상자 안 제목과 설명(seed-callout__description)은 SEED 기본 t4 14px 이에요. 16px 은 상자에 바로 들어간 글에만 걸려요. 오류 요약은 짧은 목록이라 14px(text-sub)로 두고 문서를 실측에 맞췄어요." },
  ],
}} />;
}
