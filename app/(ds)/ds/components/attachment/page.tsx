import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "파일 첨부" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Attachment field", title: "파일 첨부", desc: "명함이나 도면처럼 파일 하나를 붙이는 칸이에요. 80px 네모 칸을 누르면 파일을 고르고, 붙인 파일은 칸 옆에 작게 보여요.",
  seed: "AttachmentField + AttachmentInput (maxFiles 1, accept)", where: "파트너 문의 03(명함, 도면 / 자료, 시공 사진)",
  base: "/ds/components/attachment", spec: "attachment", specDate: DATE,
  anatomy: { demo: "attach-anatomy", parts: [
    { n: 1, name: "이름", en: "field label", desc: "명함. 16px 굵게(600)" },
    { n: 2, name: "붙이는 칸", en: "attachment-input trigger", desc: "80 × 80px 직각, 1px 연한 선, 클립 아이콘 + 붙인 수(0/1)" },
    { n: 3, name: "설명", en: "description", desc: "받는 형식과 꼭 내야 하는지. 14px fg-neutral-faint" },
  ] },
  properties: [
    { id: "kinds", title: "쓰는 모습", demo: "attach-kinds", demoLabel: "명함 / 도면과 자료", table: { head: ["칸", "받는 형식", "설명 글"], rows: [
      ["명함", "image/*, .pdf", "사진 또는 PDF (없어도 됩니다)"],
      ["도면 / 자료", "image/*, .pdf, .dwg, .dxf", "PDF, 이미지, DWG, DXF (없어도 됩니다)"],
      ["시공 사진 / 포트폴리오", "image/*, .pdf", "이미지, PDF (없어도 됩니다) — OPK 마스터 문의"],
    ] } },
    { id: "state", title: "상태 state", text: "올리거나 누르면 80px 칸에 연한 덮개(bg-transparent-pressed)가 깔리고, 누르는 동안 살짝 작아져요. 파일을 붙이면 칸 옆에 파일 이름과 크기가 붙고, 칸은 1/1 로 흐려져 더 붙일 수 없어요.", demo: "attachment-states", demoLabel: "기본 / 올림 / 초점 / 누름 / 붙임 — 붙임은 작은 그림 파일을 실제로 넣은 모습", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "투명 바탕, 안쪽 1px 연한 선, 클립 아이콘 + 0/1"],
      ["올림 hover", "연한 덮개(bg-transparent-pressed). 터치 화면에는 없음"],
      ["초점 focus", "칸 안쪽 2px 잉크 테두리(Tab 으로 왔을 때)"],
      ["누름 active", "올림과 같은 덮개 + 칸이 살짝 작아짐(SEED feedback scale)"],
      ["붙임", "칸 옆에 파일 칸(이름, 크기, × 빼기). 붙인 수 1/1, 칸은 아이콘과 수가 흐려져 더 못 붙임"],
      ["오류", "없음 — 파일은 모두 「없어도 됩니다」라 비었다고 막지 않아요. 받지 않는 형식은 고르는 창에서 흐리게 보여요(accept)"],
      ["사용 안 함", "없음 — 사이트에서 막힌 첨부 칸을 쓰지 않아요"],
    ] } },
    { id: "layout", title: "폭 / 놓는 법", text: "파트너 문의 03 에서 칸 두 개(명함, 도면 / 자료)를 나란히 둬요. 칸 크기는 80 × 80px 로 늘 같고, 붙인 파일 칸은 그 오른쪽에 붙어요.", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "두 칸 나란히, 칸 하나 폭 408px"],
      ["폰 390", "한 줄에 하나(350px), 위아래로"],
    ] } },
  ],
  guidelines: [
    { id: "optional", title: "없어도 되면 설명에 적기", text: "파일이 없어도 문의할 수 있으면 설명 끝에 「(없어도 됩니다)」를 붙여요. 파트너 문의는 B2B 라 하십시오체예요." },
    { id: "accept", title: "받는 형식은 칸과 설명 둘 다", dodont: [
      { ok: true, title: "accept 와 설명을 같게", text: "accept 에 넣은 형식을 설명에도 그대로 적어요. 고르는 창에서 다른 파일이 흐려 보이는 것과 맞아요.", demo: "attachment-do-desc", h: 200 },
      { ok: false, title: "설명 없이 칸만", text: "어떤 파일을 내야 할지 몰라 문의를 멈추게 돼요.", demo: "attachment-dont-nodesc", h: 180 },
    ] },
    { id: "one", title: "칸마다 파일 하나", text: "maxFiles={1}. 여러 장이 필요하면 칸을 나눠 이름으로 구분해요.", dodont: [
      { ok: true, title: "칸을 나눠 이름 붙이기", text: "명함, 도면 / 자료처럼 칸마다 무엇을 내는지 보여요.", demo: "attachment-do-split", h: 200 },
      { ok: false, title: "한 칸에 여러 파일", text: "「첨부 파일」 한 칸에 몰아 받으면 어느 것이 명함인지 받는 쪽도 헷갈려요.", demo: "attachment-dont-many", h: 200 },
    ] },
  ],
  specParts: { label: "1 이름", trigger: "2 붙이는 칸", desc: "3 설명" },
  a11y: [
    ["이름", "보이는 이름이 파일 고르기 input 의 이름이 돼요"],
    ["설명", "설명은 aria-describedby 로 함께 읽혀요"],
    ["누르는 곳", "80 × 80px"],
  ],
}} />;
}
