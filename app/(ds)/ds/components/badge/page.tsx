import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "배지" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Badge", title: "배지", desc: "상태를 짧게 알리는 작은 표시예요. 글 옆에 붙는 SEED 배지와, 사진 위 오른쪽 아래에 붙는 연출 표시 두 가지가 있어요.",
  seed: "Badge (tone neutral / brand, variant weak / solid)", where: "쇼룸 상태, 상담 무료 / AI로 만든 모든 사진과 3D 영상",
  base: "/ds/components/badge", spec: "badge", specDate: DATE,
  anatomy: { demo: "badge-anatomy", parts: [
    { n: 1, name: "SEED 배지", en: "badge root", desc: "높이 20px 직각, 좌우 6px, 연한 바탕" },
    { n: 2, name: "글", en: "label", desc: "11px 중간 굵기 — 2 ~ 6자" },
    { n: 3, name: "연출 표시", en: "sg-note", desc: "사진 오른쪽 아래. 검정 62% 바탕 + 흰 12px, 좌우 8px" },
  ] },
  properties: [
    { id: "tone", title: "종류", demo: "badge", demoLabel: "SEED 배지 3가지 / 사진 위 연출 표시", table: { head: ["종류", "모양", "쓰는 곳"], rows: [
      ["neutral weak", "회색 바탕, 보조 글", "상태(오픈 준비 중)"],
      ["brand weak", "연한 초록 바탕, 진한 초록 글(green-1000)", "글 옆 좋은 점"],
      ["brand solid (사진 위)", "초록 바탕(green-600), 검정 글 13px 굵게 — 7.8:1, 흰 글은 2.4:1 이라 쓰지 않음", "사진 위 좋은 점(상담 무료, 방식 상세 비교 사진)"],
      ["neutral solid", "회색 800 바탕, 흰 글", "강조(NEW) — 거의 쓰지 않음"],
      ["AI 연출 이미지", "사진 위 검정 반투명", "AI로 만든 사진 모두"],
      ["3D 연출", "같은 모양", "3D 영상이 나올 때(3D 열림 카드)"],
    ] } },
    { id: "state", title: "상태 state", text: "배지는 누르는 부품이 아니라 올림, 초점, 누름에 바뀌는 것이 없어요. 바뀌는 것은 놓인 곳뿐이에요. 사진 카드에서 3D 영상이 돌기 시작하면 「AI 연출 이미지」가 0.3초에 사라지고 같은 자리에 「3D 연출」이 나타나요.", demo: "badge-states", demoLabel: "글 옆 종류별 / 사진 위(밝은 사진, 어두운 사진, 3D 영상)", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "글 옆: 높이 20px, 11px / 500, 연한 바탕. 사진 위: 오른쪽 12px, 아래 10px, 검정 62% 바탕 + 흐림 6px, 흰 12px"],
      ["올림 hover", "없음 — 배지만 따로 바뀌지 않아요. 카드 전체를 올렸을 때 사진이 커져도 배지는 제자리"],
      ["초점 focus", "없음 — 초점을 받지 않아요(글일 뿐이에요)"],
      ["누름 active", "없음 — 누르는 부품이 아니에요"],
      ["3D 영상이 돌 때", "「AI 연출 이미지」 투명 0, 「3D 연출 / ○○ 여는 모습」 투명 1 — 0.3초. 움직임 줄이기면 영상과 3D 표시를 숨겨요"],
      ["사용 안 함", "없음 — 누르는 부품이 아니에요. 알릴 까닭이 없으면 배지를 빼요"],
    ] } },
    { id: "width", title: "폭 / 놓는 법", text: "배지는 글 길이만큼이고 줄을 바꾸지 않아요(PC와 폰 같음). 사진 위 표시는 사진 상자 오른쪽 아래 구석에 붙어(position absolute) 사진 크기가 바뀌어도 늘 같은 자리예요.", table: { head: ["놓는 곳", "규칙"], rows: [
      ["글 옆", "제목 오른쪽 같은 줄, 가운데 맞춤. 폰에서 제목이 길면 다음 줄로 내려가도 괜찮아요"],
      ["사진 위", "오른쪽 12px, 아래 10px. 첫 화면 사진은 오른쪽 여백(--gm)에, 아래 14px"],
      ["엔터프라이즈 자료 사진(폰)", "위쪽 12px 로 올라가요 — 아래 글과 겹치지 않게"],
    ] } },
  ],
  guidelines: [
    { id: "ai", title: "만든 사진은 꼭 표시", text: "AI로 만든 사진에는 「AI 연출 이미지」, 3D 영상에는 「3D 연출」을 빠짐없이 붙여요. 공장, 사람, 실제 현장처럼 보이는 사진은 AI로 만들지 않아요." },
    { id: "memo", title: "내부 메모는 배지로 보이지 않기", dodont: [
      { ok: true, title: "고객에게 뜻이 있는 상태", text: "오픈 준비 중, 상담 무료", demo: "badge-do-status", h: 90 },
      // copy-lint-ignore — 하지 말 것 예시
      { ok: false, title: "내부 상태", text: "확인 중, 미정, TBD 는 고객 화면에 배지로 쓰지 않아요.", demo: "badge-dont-memo", h: 90 },
    ] },
    { id: "short", title: "짧게 한 개", text: "배지는 한 곳에 하나, 2 ~ 6자예요.", dodont: [
      { ok: true, title: "하나만", text: "가장 알릴 것 하나만 붙이면 바로 읽혀요.", demo: "badge-do-one", h: 90 },
      { ok: false, title: "여러 개를 나란히", text: "배지가 늘어서면 무엇이 중요한지 흐려지고 제목보다 눈에 띄어요.", demo: "badge-dont-many", h: 90 },
    ] },
  ],
  specParts: { badge: "1, 2 배지", note: "3 연출 표시" },
  specGroups: [
    { key: "tone=neutral weak", title: "neutral weak" },
    { key: "tone=brand weak", title: "brand weak" },
    { key: "tone=neutral solid", title: "neutral solid" },
    { key: "sg-note", title: "연출 표시 sg-note" },
  ],
  a11y: [
    ["글", "배지는 글이라 그대로 읽혀요. 색만으로 뜻을 전하지 않아요"],
    ["대비", "neutral weak 6.0:1, brand weak 9.3:1, 연출 표시 약 6.9:1(밝은 사진 위)"],
  ],
  findings: [
    { title: "배지 글 11px", text: "SEED 배지 글이 11px(font-size-t1)이라 캡션 최소(12 ~ 13px)보다 작아요. 쓰는 곳이 적어 지금은 두지만, 늘어나면 12px로 올릴 거리." },
  ],
}} />;
}
