import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "푸터" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Footer", title: "푸터", desc: "모든 페이지 맨 아래의 검정 띠예요. 왼쪽에는 로고와 파트너 문의, 오른쪽에는 사이트 지도, 아래에는 회사 정보와 약관 링크가 있어요.",
  where: "사이트 모든 페이지 맨 아래",
  base: "/ds/components/footer", spec: "footer", specDate: DATE,
  anatomy: { demo: "footer-anatomy", wide: 1280, parts: [
    { n: 1, name: "로고", en: "gf-brand img", desc: "흰 로고 높이 30px, 아래 저작권 12px 흰 55%" },
    { n: 2, name: "파트너 문의", en: "gf-fam", desc: "PARTNER CONTACT + 화살표, 폭 230px, 아래 1px 선. 올리면 초록(11-27 고침)" },
    { n: 3, name: "갈래 이름", en: "gf-g", desc: "도어, 브랜드, 쇼룸, 엔터프라이즈. 13px 굵게" },
    { n: 4, name: "하위 링크", en: "gf-row li a", desc: "헤더 펼침 메뉴와 같은 목록. 13px 흰 70%, 올리면 흰색" },
    { n: 5, name: "회사 정보", en: "gf-info", desc: "법인명, 쇼룸 주소, 상담 시간, 대표, 사업자등록번호, 연락처. 12px 흰 60%" },
    { n: 6, name: "약관 링크", en: "gf-legal", desc: "개인정보처리방침(초록 굵게), 끝까지 책임, 자료실" },
  ] },
  properties: [
    { id: "layout", title: "폭 / 놓는 법", demo: "footer", wide: 1280, demoLabel: "PC / 폰 390 버튼으로 폭을 바꿔 보세요", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "4칸 격자: 로고와 파트너 문의 1 ~ 2칸, 사이트 지도 3 ~ 4칸 / 아래 줄도 같은 나눔"],
      ["폰", "한 줄씩 쌓음: 로고 → 사이트 지도 → 회사 정보 → 약관. 링크는 누르는 높이 40px"],
    ] } },
    { id: "state", title: "상태 state", text: "링크는 0.25초에 걸쳐 글 색만 바뀌어요(흰 70% → 흰). 개인정보처리방침은 올려도 초록 그대로예요. 아래는 사이트 CSS 의 올림 / 초점 규칙을 그대로 고정한 모습이에요.", demo: "footer-states", demoLabel: "파트너 문의 / 하위 링크 / 약관 — 기본 / 올림 / 초점", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "하위 링크와 약관 흰 70%, 파트너 문의 흰 굵게 + 아래 1px 흰 45% 선, 개인정보처리방침 초록 굵게"],
      ["올림 hover", "하위 링크, 약관 → 흰색. 파트너 문의 → 초록(11-27 고침: .gf a:hover 에 덮이던 것, T31)"],
      ["초점 focus", "2px 흰 테두리, 3px 띄움 — 11-27 고침(사이트 공통 잉크 테두리가 검정 바탕에서 1.04:1 이던 것, T31)"],
      ["누름 active", "따로 정하지 않음 — 올림과 같은 모양"],
      ["사용 안 함", "없음 — 누를 수 없는 링크는 두지 않아요. 회사 정보는 링크가 아닌 글이에요"],
    ] } },
    { id: "data", title: "회사 정보는 한 곳에서", text: "법인명, 대표, 사업자등록번호, 연락처는 content/site.ts 의 contact 에서 가져와요. 아직 확정되지 않은 값은 가 데이터(GA-05 ~ GA-07)라 확정되면 그 한 곳만 바꿔요." },
  ],
  guidelines: [
    { id: "same", title: "헤더 메뉴와 같은 목록", dodont: [
      { ok: true, title: "SECTIONS 그대로", text: "사이트 지도는 헤더 펼침 메뉴와 같은 SECTIONS 를 써요. 메뉴를 바꾸면 푸터도 함께 바뀌어요.", demo: "footer-do-same", h: 120 },
      { ok: false, title: "푸터만 다른 이름", text: "헤더는 「OPK 이야기」인데 푸터는 「회사 소개」면 같은 곳인지 몰라요.", demo: "footer-dont-same", h: 120 },
    ] },
    { id: "privacy", title: "개인정보처리방침은 가장 눈에 띄게", dodont: [
      { ok: true, title: "초록 굵게, 맨 앞", text: "법이 요구하는 링크라 약관 링크 중 맨 앞에 초록 굵은 글로 둬요.", demo: "footer-do-privacy" },
      { ok: false, title: "다른 링크와 똑같이, 맨 뒤", text: "흰 70% 글 사이에 묻혀 찾기 어려워져요.", demo: "footer-dont-privacy" },
    ] },
    { id: "float", title: "떠 있는 버튼은 푸터를 가리지 않게", text: "맞춤 옵션, 비교함처럼 화면 아래에 떠 있는 것은 푸터가 보이면 숨거나 비켜요." },
  ],
  specParts: { foot: "푸터 띠", logo: "1 로고", fam: "2 파트너 문의", group: "3 갈래 이름", link: "4 하위 링크", info: "5 회사 정보", legal: "6 약관 링크" },
  a11y: [
    ["영역", "footer 요소, 사이트 지도는 nav aria-label=\"사이트 지도\""],
    ["대비", "하위 링크(흰 70%) 약 9.7:1, 회사 정보(흰 60%) 약 7.3:1, 초록 링크 약 8.1:1 (검정 #0b0b0b 바탕)"],
    ["로고", "alt=\"OPK\""],
  ],
  findings: [
    { title: "11-24 고침: 푸터 바탕 토큰", text: "푸터 바탕 #0b0b0b 이 토큰 밖 값이었어요. 색은 그대로 두고 color-bg-footer 토큰으로 이름을 붙였어요(T23)." },
    { title: "회사 정보는 가 데이터", text: "대표, 사업자등록번호, 연락처는 실제 값을 받으면 바꿀 가 데이터예요(content/site.ts GA-05 ~ GA-07). 공개 전에 꼭 바꿔야 해요." },
  ],
}} />;
}
