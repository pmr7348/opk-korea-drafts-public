import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "체크박스" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Checkbox", title: "체크박스", desc: "동의처럼 켜고 끄는 항목이에요. 직각 네모, 고르면 OPK 초록 바탕에 검정 체크예요.",
  seed: "Checkbox (tone brand, size large)", where: "상담 신청과 파트너 문의의 동의",
  base: "/ds/components/checkbox", spec: "checkbox", specDate: DATE,
  anatomy: { demo: "cb-anatomy", parts: [
    { n: 1, name: "줄", en: "root (label)", desc: "네모와 글을 묶은 누르는 영역 — 글을 눌러도 체크돼요" },
    { n: 2, name: "네모", en: "checkmark", desc: "24px 직각, 안쪽 1px 경계(stroke-field). 고르면 초록 + 검정 체크" },
    { n: 3, name: "글", en: "label", desc: "16px 잉크. 필수면 (필수)" },
  ] },
  properties: [
    { id: "state", title: "상태 state", text: "SEED 체크박스 그대로예요. 올리거나 누르면 네모에 연한 덮개(bg-transparent-pressed)가 깔리고, 누르는 동안 살짝 작아져요. 고르면 초록 바탕에 검정 체크, 키보드로 오면 2px 잉크 테두리를 2px 띄워 그려요.", demo: "checkbox-states", demoLabel: "안 고름 / 고름 / 오류 / 사용 안 함 — 올림, 초점, 누름을 고정", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "투명 바탕, 안쪽 1px 칸 선(stroke-field)"],
      ["올림 hover", "네모에 연한 덮개(bg-transparent-pressed). 터치 화면에는 없음"],
      ["초점 focus", "2px 잉크 테두리, 2px 띄움(Tab 으로 왔을 때)"],
      ["누름 active", "올림과 같은 덮개 + 네모가 살짝 작아짐(SEED feedback scale)"],
      ["고름", "초록(bg-brand-solid) + 검정 체크(흰 체크 금지 — 2.4:1). 올리거나 누르면 진한 초록(bg-brand-solid-pressed)"],
      ["오류", "빨간 경계(stroke-critical) + 아래 빨간 안내 — 필수 동의 없이 보냈을 때"],
      ["사용 안 함", "없음 — 사이트에서 막힌 체크박스를 쓰지 않아요. SEED 기본 모양(회색 바탕, 연한 글)만 있어요"],
    ] } },
    { id: "layout", title: "폭 / 놓는 법", text: "폭과 상관없이 같은 크기예요(줄 높이 44px, 네모 24px). 폼 맨 아래 동의 줄(ct-agree)에 놓고, 위에 1px 연한 선과 20px 여백을 둬요. 같은 줄 오른쪽 끝에 「동의 내용 보기」 글 버튼이 붙고, 폰에서 자리가 모자라면 그 버튼이 아래 줄로 내려가요.", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "체크박스 왼쪽, 「동의 내용 보기」 오른쪽 끝(줄 폭 안에서 양끝 맞춤)"],
      ["폰 390", "같은 줄. 글이 길면 「동의 내용 보기」 가 다음 줄로(flex-wrap)"],
    ] } },
  ],
  guidelines: [
    { id: "row", title: "글은 한 줄로", text: "네모만이 아니라 글을 눌러도 체크돼요. 동의 내용은 글에 다 넣지 말고 「동의 내용 보기」로 펼쳐요.", dodont: [
      { ok: true, title: "무엇에 동의하는지 한 줄", text: "개인정보 수집과 이용에 동의해요 (필수)", demo: "checkbox-do-short", h: 120 },
      { ok: false, title: "동의 내용을 글에 다 넣기", text: "세 줄로 넘어가 무엇에 동의하는지 한눈에 안 보이고, 누르는 줄도 길어져요.", demo: "checkbox-dont-long", h: 150 },
    ] },
    { id: "consent", title: "필수 동의는 직접", dodont: [
      { ok: true, title: "빈 칸으로 시작", text: "개인정보 동의는 사용자가 직접 체크해요.", demo: "checkbox-do-empty", h: 140 },
      { ok: false, title: "미리 체크", text: "필수 동의를 미리 체크해 두지 않아요. 읽지 않고 넘어가게 돼요.", demo: "checkbox-dont-prechecked", h: 140 },
    ] },
    { id: "vs-chip", title: "체크박스와 칩", text: "켜고 끄는 한 가지는 체크박스, 여러 개 중 고르기는 체크 칩(Chip.Toggle)이에요." },
  ],
  specParts: { row: "1 줄", box: "2 네모", check: "2 체크", label: "3 글" },
  a11y: [
    ["요소", "label 안의 input type=checkbox — 화면 읽기가 「체크 상자, 선택됨」 으로 읽어요"],
    ["키보드", "Tab 으로 옮기고 Space 로 체크"],
    ["누르는 영역", "줄 높이 44px(네모와 글 모두 누르는 곳)"],
    ["대비", "경계 3.42:1, 초록 위 검정 체크 7.8:1"],
  ],
  findings: [
    { title: "11-24 고침: 줄 높이 36 → 44px", text: "SEED size large 규칙(36px)이 같은 무게로 이기던 것을 바로잡아 누르는 영역 44px을 맞췄어요(custom-registry T16)." },
    { title: "11-24 고침: 오류 빨간 경계", text: "SEED 가 data-invalid 만 붙이고 모양이 없던 것에 빨간 경계를 더했어요(custom-registry T17)." },
    { title: "11-24 고침: 초점 테두리를 잉크로", text: "SEED 기본 초점 색(파랑 #5e98fe)을 OPK 잉크로 바꿨어요(opk-tokens.css --seed-color-stroke-focus-ring, custom-registry T15). 이제 버튼과 SEED 부품의 키보드 초점이 같은 색이에요." },
  ],
}} />;
}
