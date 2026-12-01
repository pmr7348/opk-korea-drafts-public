import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "카드" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Card", title: "카드", desc: "사진 4:5, 라벨과 화살표, 제목, 설명 한 줄로 된 기본 카드예요. 격자 한 칸에 하나씩 놓고, 문 디자인 카드에는 비교함 담기가 붙어요.",
  where: "방식 / 공간 / 느낌 / 디자인 상세의 디자인 목록, 문 고르기, 회사, 끝까지 책임",
  base: "/ds/components/card", spec: "card", specDate: DATE,
  anatomy: { demo: "card-anatomy", parts: [
    { n: 1, name: "사진", en: "figure", desc: "4:5, 빈 바탕 gray-300. 올리면 1.05배로 1.2초에 걸쳐 커짐" },
    { n: 2, name: "연출 표시", en: "sg-note", desc: "AI로 만든 사진이면 오른쪽 아래(검정 62% + 흰 12px)" },
    { n: 3, name: "라벨", en: "sg-card-k", desc: "방식이나 공간(12px, fg-neutral-faint). 사진에서 16px 아래" },
    { n: 4, name: "화살표", en: "svg", desc: "링크 카드만. 올리면 초록 800, 오른쪽 4px" },
    { n: 5, name: "제목", en: "h3", desc: "18 ~ 20px 굵게(700). 라벨에서 8px 아래" },
    { n: 6, name: "설명", en: "sg-card-s", desc: "14px, 줄 높이 1.6, 1 ~ 2줄" },
  ] },
  properties: [
    { id: "kinds", title: "종류", demo: "card-kinds", demoLabel: "디자인 카드 / 안내 카드", table: { head: ["종류", "무엇이 붙나", "쓰는 곳"], rows: [
      ["디자인 카드", "비교함 담기(+), 3D 열림, 아침 / 저녁", "문 디자인 목록"],
      ["안내 카드", "링크 없이 사진 + 제목 + 설명", "회사 「다섯 단계」, 끝까지 책임"],
    ] } },
    { id: "state", title: "상태 state", text: "카드 전체가 링크 하나예요. 올리면 사진이 1.2초에 걸쳐 1.05배로 커지고 화살표가 0.35초에 초록 800 으로 오른쪽 4px 움직여요. 비교함 담기(+)는 카드와 따로 눌리는 형제 버튼이에요.", demo: "card-states-all", demoLabel: "기본 / 올림 / 초점 / 비교함 담기 초점 / 비교함에 담음", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "사진, 라벨, 제목, 설명. 사진 오른쪽 위에 + 만 보이는 비교함 담기"],
      ["올림 hover", "사진 1.05배(1.2초), 화살표 초록 800 으로 오른쪽 4px(0.35초). 터치 화면에는 없음"],
      ["초점 focus", "카드 전체에 2px 잉크 테두리, 3px 띄움(사이트 공통 :focus-visible)"],
      ["누름 active", "따로 정하지 않음 — 마우스로 누를 때는 올림 모양 그대로"],
      ["비교함 담기 올림 / 초점", "올리면 유리 바탕이 조금 진해지고(흰 16% → 30%), 키보드 초점이면 「비교함에 담기」 글이 펼쳐져요"],
      ["고름 (담음)", "비교함 담기가 초록 바탕 + 체크(✓). 다시 누르면 빠짐"],
      ["사용 안 함", "없음 — 누를 수 없는 카드는 링크 없는 안내 카드로 그려요"],
    ] } },
    { id: "layout", title: "놓는 법", table: { head: ["폭", "칸", "참고"], rows: [
      ["PC", "4칸에 한 장씩, 칸 안쪽 여백 --gp", "줄 사이 44 ~ 80px(화면 높이 7%)"],
      ["900px 이하", "2칸", "홀수 마지막 카드는 가로로 펼침(사진 | 글)"],
      ["900px 이하 + mobileOne", "1칸", "사진 속 내용(앱 화면 등)이 작아 안 보일 때 한 줄에 하나씩 크게 — 「끝까지 책임」 앱 카드(11-25)"],
    ] } },
  ],
  guidelines: [
    { id: "same-start", title: "모든 카드 같은 시작선", dodont: [
      { ok: true, title: "칸 안쪽 여백을 모두 같게", text: "모든 카드가 --gp 만큼 들어가야 사진 크기와 제목 줄이 맞아요.", demo: "card-do-start", h: 420 },
      { ok: false, title: "첫 카드만 여백 0", text: "첫 카드 사진만 커지고 제목 줄이 어긋나요(11-24 시각 QA V20).", demo: "card-dont-start", h: 420 },
    ] },
    { id: "ratio", title: "사진 비율은 4:5 하나", text: "사진 안에서 문이 가운데 1/3에 오도록 고른 사진을 써요.", dodont: [
      { ok: true, title: "한 줄 모두 4:5", text: "사진 아래 라벨과 제목 줄이 가지런해요.", demo: "card-do-ratio", h: 420 },
      { ok: false, title: "비율이 다른 사진 섞기", text: "한 장만 정사각이면 그 카드의 글이 위로 올라가 줄이 흐트러져요.", demo: "card-dont-ratio", h: 420 },
    ] },
    { id: "text", title: "제목과 설명", text: "제목은 디자인 이름 그대로(밀크 라인), 설명은 프레임과 유리를 한 문장으로. 설명이 두 줄을 넘지 않게 해요." },
  ],
  specParts: { cell: "칸", photo: "1 사진", img: "1 사진 이미지", note: "2 연출 표시", label: "3 라벨", arrow: "4 화살표", title: "5 제목", desc: "6 설명" },
  a11y: [
    ["링크", "카드 전체가 하나의 링크(a). 비교함 담기는 링크 밖 형제 버튼이라 따로 눌려요"],
    ["사진", "글과 같은 내용이라 alt=\"\"(꾸밈). 디자인 상세의 큰 사진은 무엇이 보이는지 적어요"],
    ["대비", "제목 18.9:1, 라벨과 설명 4.9:1, 연출 표시 약 6.9:1(밝은 사진 위)"],
  ],
}} />;
}
