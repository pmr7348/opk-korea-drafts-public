import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "옆 패널" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Side panel", title: "옆 패널", desc: "페이지를 떠나지 않고 옵션을 고르는 패널이에요. 넓은 화면에서는 오른쪽에서, 폰에서는 아래에서 올라와요.",
  seed: "ResponsiveSidePanel (size small, layerIndex 93, showHandle)", where: "디자인 상세 「맞춤 옵션」(프레임, 유리, 손잡이, 간살)",
  base: "/ds/components/side-panel", spec: "side-panel", specDate: DATE,
  anatomy: { demo: "panel-anatomy", wide: 1280, parts: [
    { n: 1, name: "제목과 설명", en: "title / description", desc: "나만의 문으로. 제목 20px 굵게, 설명 14px fg-neutral-subtle" },
    { n: 2, name: "닫기", en: "closeButton", desc: "52px 직각, 1px 연한 선. Esc, 바깥 누르기로도 닫힘" },
    { n: 3, name: "고른 구성 요약", en: "cz-sum", desc: "3D 문 미리보기(화면 높이 32%, 240 ~ 380px) + 고른 옵션 한 줄 + 상담 신청 버튼. 회색 바탕, 위에 붙어 있음(sticky)" },
    { n: 4, name: "옵션 묶음", en: "cz-group", desc: "묶음 이름 + 지금 고른 것, 아래에 선택 칩" },
    { n: 5, name: "가림막", en: "backdrop", desc: "검정 46%. 누르면 닫힘" },
  ] },
  properties: [
    { id: "state", title: "상태 state", text: "패널은 열림과 닫힘 두 가지이고, 상태가 바뀌는 곳은 여는 버튼과 옵션 칩이에요. 여는 버튼은 올리면 잉크 바탕에 흰 글로 뒤집히고, 푸터가 보이면 0.3초에 12px 내려가며 사라져요. 옵션 칩은 고르면 잉크 바탕이에요.", demo: "side-panel-states", demoLabel: "여는 버튼 기본 / 올림 / 초점 / 누름 / 숨음, 옵션 칩 — 사이트 CSS 그대로", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "여는 버튼: 흰 바탕, 1px 잉크 선, 높이 40px(누르는 영역 44px), 14px / 600. 화면 오른쪽 20px, 아래 88px 에 떠 있음"],
      ["올림 hover", "여는 버튼이 잉크 바탕, 흰 글. 옵션 칩은 연한 회색 바탕(SEED data-hover)"],
      ["초점 focus", "2px 잉크 테두리, 3px 띄움. 패널이 열리면 초점이 패널 안으로 들어가 머물러요"],
      ["누름 active", "여는 버튼은 올림과 같음. 칩은 SEED 누름 바탕"],
      ["고름", "옵션 칩이 잉크 바탕, 흰 글. 묶음 이름 옆에 고른 이름, 기본값에서 바꾸면 「바꿈」"],
      ["열림", "가림막 검정 46% + 패널(넓은 화면 오른쪽 480px, 폰 아래 시트). 페이지 스크롤 멈춤"],
      ["숨음", "푸터가 보이면 여는 버튼이 투명 0, 12px 아래로(0.3초), 누를 수 없음"],
      ["사용 안 함", "없음 — 여는 버튼과 칩을 막지 않아요. 고를 수 없는 옵션은 칩을 아예 두지 않아요"],
    ] } },
    { id: "responsive", title: "폭 / 놓는 법", text: "열리는 방향과 크기가 폭에 따라 바뀌고, 안의 옵션 칩은 줄을 바꿔 쌓여요.", table: { head: ["폭", "모양"], rows: [
      ["넓은 화면", "오른쪽 옆 패널, 폭 480px(size small)"],
      ["폰", "아래에서 올라오는 시트, 위에 손잡이(showHandle)"],
      ["여는 버튼", "PC 와 폰 모두 화면 오른쪽 아래에 떠 있음(내용만큼 폭) — 푸터가 보이면 숨음"],
    ] } },
    { id: "door3d", title: "3D 문 미리보기", demo: "door3d-variants", demoLabel: "블랙 + 플루트 + 격자 / 다크 브라운 + 브론즈 + 가로 2 / 샌드 베이지 + 샤틴 + 세로 3", table: { head: ["할 수 있는 것", "모습"], rows: [
      ["옵션 바로 입히기", "프레임 색, 유리, 손잡이, 간살을 고르는 즉시 두 짝 슬라이딩 문 모형에 반영"],
      ["끌어서 돌려 보기", "좌우 약 35°까지 돌려 두께와 레일을 봄"],
      ["열어 보기", "한 짝이 옆 짝 뒤로 밀려 겹침. 움직임 줄이기면 바로 바뀜"],
      ["불러오지 못할 때", "원래 도식 그림(DoorPreview)을 그대로 보여 줌"],
    ] } },
    { id: "layer", title: "층", text: "layerIndex 93 으로 헤더(80)와 펼침 메뉴보다 위에 떠요. 열려 있는 동안 페이지는 스크롤되지 않아요." },
  ],
  guidelines: [
    { id: "keep", title: "고른 것은 닫아도 남기기", text: "패널을 닫았다 다시 열어도 고른 옵션이 그대로예요. 고른 구성은 상담 신청서에 그대로 담겨요." },
    { id: "when", title: "페이지를 떠나지 않아도 될 때", dodont: [
      { ok: true, title: "보던 디자인 위에서 옵션 고르기", text: "사진과 설명을 본 그 자리에서 옵션을 바꿔 보고 바로 상담 신청으로 이어져요.", demo: "side-panel-do-options", h: 300 },
      { ok: false, title: "긴 글이나 새 흐름", text: "읽을거리나 여러 단계 폼은 패널 대신 페이지로 보내요.", demo: "side-panel-dont-flow", h: 360 },
    ] },
    { id: "button", title: "여는 버튼은 화면 아래에 떠 있게", text: "디자인 상세에서는 「맞춤 옵션」 버튼이 화면 아래에 떠 있고, 푸터가 보이면 숨어요(푸터 글을 가리지 않게).", dodont: [
      { ok: true, title: "본문 위에 떠 있음", text: "어디까지 내려 읽어도 같은 자리에서 열 수 있어요.", demo: "side-panel-do-float", h: 220 },
      { ok: false, title: "푸터 위에 그대로", text: "푸터의 회사 정보와 약관 링크를 가려요.", demo: "side-panel-dont-float", h: 220 },
    ] },
  ],
  specParts: { panel: "패널", title: "1 제목", close: "2 닫기", sum: "3 요약", backdrop: "5 가림막" },
  findings: [
    { title: "11-24 고침: 문 그림을 3D 로", text: "도식 그림이 작아(화면 높이 18%) 옵션을 바꿔도 차이가 잘 안 보였어요. Three.js 3D 모형으로 바꾸고 크기를 키웠어요(T25)." },
  ],
  a11y: [
    ["대화 상자", "열리면 초점이 패널 안에 머물고(포커스 가둠), Esc 와 바깥 누르기로 닫혀요(SEED)"],
    ["이름", "제목과 설명이 대화 상자의 이름과 설명으로 읽혀요"],
    ["여는 버튼", "aria-haspopup=\"dialog\""],
    ["3D 미리보기", "그림 전체에 고른 구성을 적은 이름(role=\"img\"), 아래에 같은 내용 글. 열어 보기는 aria-pressed 버튼"],
  ],
}} />;
}
