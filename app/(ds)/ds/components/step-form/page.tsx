import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "단계형 폼" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Patterns / Step form", title: "단계형 폼", desc: "긴 신청서를 01 ~ 04 단계로 나누고, 오른쪽에 「내 신청」 요약과 보내기 버튼을 붙여 두는 패턴이에요. 상담 신청과 파트너 문의가 같은 틀을 써요.",
  seed: "TextField, Select, Chip, Checkbox, DatePicker, AttachmentField, Callout 을 묶음", where: "상담 신청(B2C 4단계), 파트너 문의(B2B 4단계)",
  base: "/ds/components/step-form",
  specNote: "여러 부품을 묶은 패턴이라 따로 뽑은 스펙 표가 없어요. 칸마다 입력칸, 선택칸, 선택 칩, 날짜 고르기, 체크박스, 파일 첨부, 안내 상자의 스펙을 따라요.", specDate: DATE,
  anatomy: { demo: "steps-anatomy", wide: 1280, parts: [
    { n: 1, name: "단계 머리", en: "ct-step-h", desc: "번호 01 ~ 04(14px 굵게 초록) + 질문(「어떻게 상담할까요?」 20 ~ 26px 굵게) + 설명 14px 한 줄" },
    { n: 2, name: "단계 내용", en: "ct-ways / ct-f", desc: "그 단계의 칸들. 01 은 사진 카드 3장 중 고르기, 02 이후는 날짜, 칩, 입력칸" },
    { n: 3, name: "내 신청 요약", en: "ct-sum", desc: "고른 것을 바로 보여 주는 회색 상자. 넓은 화면에서는 오른쪽에 붙어 따라옴(sticky)" },
    { n: 4, name: "남은 필수", en: "ct-req", desc: "이름, 휴대폰 번호, 동의 — 채우면 체크가 초록으로. 머리에 「필수 3개 남음」 → 「신청 준비 완료」" },
    { n: 5, name: "보내기", en: "ct-submit", desc: "잉크 두 칸 버튼. 글은 고른 방법에 맞춰 바뀜(쇼룸 방문 신청하기)" },
  ] },
  properties: [
    { id: "steps", title: "단계 나누기", table: { head: ["단계", "상담 신청(B2C)", "파트너 문의(B2B)"], rows: [
      ["01", "어떻게 상담할까요? — 쇼룸 방문 / 전화 / 집 방문 실측", "어떤 업체이신가요? — 업체 유형"],
      ["02", "언제가 편하세요? — 날짜, 시간대", "무엇이 필요하십니까?"],
      ["03", "어떤 문을 생각하세요? — 공간, 방식, 공사 시기, 하고 싶은 말", "유형별 질문 — 유형에 맞는 칸, 명함, 도면"],
      ["04", "누구에게 연락드릴까요? — 이름, 휴대폰, 동의", "담당자 정보 — 이름, 연락처, 동의"],
    ] } },
    { id: "state", title: "상태 state", text: "상담 방법 카드는 고르면 2px 잉크 테두리 안쪽에 연초록 바탕, 오른쪽 위 동그라미가 잉크로 채워지며 ✓ 가 보여요. 보내기는 올리면 회색 900 으로 조금 밝아지고, 보내는 동안 60% 흐려지며 누를 수 없어요. 「내 신청」 머리는 필수가 남으면 빨강, 다 채우면 초록이에요.", demo: "step-form-states", demoLabel: "방법 카드 / 보내기 / 내 신청 / 오류 — 사이트 CSS 그대로", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본 (처음)", "필수 칸이 빈 채로 열려요. 모를 수 있는 질문은 기본값(상관없음, 아직 정하지 않았어요)을 골라 둬요. 카드 사진은 82% 불투명"],
      ["올림 hover", "카드 사진이 100% 불투명(0.25초), 테두리는 그대로. 보내기는 잉크 → 회색 900"],
      ["초점 focus", "카드: 초록 600 2px 테두리, 2px 띄움(안쪽 라디오에 키보드 초점). 보내기: 2px 잉크 테두리, 3px 띄움"],
      ["누름 active", "따로 정하지 않음 — 올림과 같음"],
      ["고름", "카드: 2px 잉크 테두리(안쪽), 연초록 바탕(bg-brand-weak), ✓ 동그라미 잉크. 요약 상자 사진과 글이 바로 바뀜"],
      ["채우는 중", "「필수 n개 남음」(빨강) → 「신청 준비 완료」(초록). 채운 필수는 체크가 초록 800"],
      ["오류", "보내기를 눌렀는데 빠진 칸: 빨간 칸 + 칸 아래 오류 문구, 폼 끝에 안내 상자(critical) 「입력이 빠진 칸이 n개 있어요」, 첫 빈 칸으로 스크롤하고 초점"],
      ["사용 안 함 (보내는 중)", "보내기가 disabled + aria-busy, 60% 불투명, 커서 progress — 다시 누를 수 없음"],
      ["보낸 뒤", "같은 자리에 접수 완료 화면(role=status) — 접수 번호, 내가 보낸 내용, 다음에 일어날 일 순서, 홈으로"],
    ] } },
    { id: "responsive", title: "폭", demo: "steps", wide: 1280, demoLabel: "PC / 폰 390 버튼으로 폭을 바꿔 보세요", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "4칸 격자: 폼 1 ~ 3칸, 요약 4칸(따라옴)"],
      ["1100px 이하", "요약이 폼 아래로 내려가고 따라오지 않음"],
    ] } },
  ],
  guidelines: [
    { id: "question", title: "단계 이름은 질문으로", dodont: [
      { ok: true, title: "어떻게 상담할까요?", text: "고객이 지금 무엇을 정하면 되는지 바로 알아요.", demo: "step-form-do-question", h: 140 },
      { ok: false, title: "상담 방법 선택", text: "딱딱한 항목 이름은 서류처럼 느껴져요.", demo: "step-form-dont-question", h: 140 },
    ] },
    { id: "required", title: "필수는 마지막 단계에 적게", text: "꼭 받아야 하는 것은 이름, 연락처, 동의뿐이에요. 나머지는 「정해진 게 없어도 괜찮아요」라고 적고 비워도 보낼 수 있게 해요." },
    { id: "errors", title: "오류는 칸 옆과 버튼 위 두 곳에", text: "빠진 칸 바로 아래에 고치는 법을 적고, 보내기 버튼 위에 몇 개가 빠졌는지 한 줄로 모아 알려요. 첫 빈 칸으로 데려가요.", dodont: [
      { ok: true, title: "칸 아래 고치는 법 + 개수 요약", text: "무엇이 빠졌고 어떻게 고치면 되는지 두 곳에서 알려 줘요.", demo: "step-form-do-errors", h: 260 },
      { ok: false, title: "빨간 테두리만", text: "무엇이 틀렸는지, 몇 개가 남았는지 알 수 없어요.", demo: "step-form-dont-errors", h: 200 },
    ] },
    { id: "tone", title: "B2C 와 B2B 말투", text: "상담 신청은 해요체, 파트너 문의는 하십시오체예요. 틀과 부품은 같아요." },
  ],
  a11y: [
    ["묶음", "단계마다 fieldset + legend(번호, 질문, 설명)"],
    ["오류", "빠진 칸은 aria-invalid 와 오류 문구, 버튼 위 안내 상자는 role=\"alert\". 첫 빈 칸에 초점"],
    ["보내기", "보내는 동안 aria-busy, 접수 완료는 role=\"status\" 로 읽힘"],
    ["요약", "요약 상자의 보내기는 form 속성(form=\"cf-form\")으로 폼과 이어져 있어 어디서 눌러도 같은 폼을 보내요"],
  ],
}} />;
}
