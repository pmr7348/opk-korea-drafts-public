import { DesignPage } from "@/components/ds/DetailPages";

export const metadata = { title: "비교함" };

const DATE = "2026-11-24";

export default function Page() {
  return <DesignPage {...{
  k: "Components / Compare tray", title: "비교함", desc: "마음에 드는 디자인을 최대 3개까지 담아 나란히 비교하는 패턴이에요. 카드의 + 로 담으면 화면 아래에 비교함이 떠요.",
  where: "모든 문 디자인 카드(홈 공간 카드 포함, 11-25), 디자인 상세, /doors/compare",
  base: "/ds/components/compare", spec: "compare", specDate: DATE,
  anatomy: { demo: "compare-anatomy", parts: [
    { n: 1, name: "담기 버튼", en: "ctg", desc: "+ 비교함에 담기. 글 옆은 높이 48px(A 행동 버튼), 카드 위에서는 작게(36px, 누르는 영역 44px) 있다가 올리면 펼쳐짐" },
    { n: 2, name: "담은 상태", en: "ctg.on", desc: "✓ 담았어요 — 진한 초록(green-900) + 흰 글" },
    { n: 3, name: "담은 사진", en: "ctray-items", desc: "작은 사진과 빼기(×)" },
    { n: 4, name: "개수와 안내", en: "ctray-n", desc: "2 / 3 + 다음에 할 일" },
    { n: 5, name: "모두 빼기", en: "ctray-clear", desc: "담은 것을 한 번에 비움. 글 버튼(흰 60%), 2개 이상 담았을 때만" },
    { n: 6, name: "비교하기", en: "ctray-go", desc: "2개부터 켜짐(흰 바탕 잉크 글). 1개면 꺼짐" },
  ] },
  properties: [
    { id: "state", title: "상태 state", text: "글 옆 담기 버튼은 올리면 잉크 바탕에 흰 글로 뒤집히고, 담으면 진한 초록 바탕에 ✓ 「담았어요」가 돼요. 사진 위 작은 담기는 마우스로 카드를 올리면 「+ 비교」로 펼쳐지고(0.3초), 터치 화면에서는 펼치지 않아요. 비교함은 1개일 때 비교하기가 꺼져 있다가 2개부터 켜져요.", demo: "compare-states-all", demoLabel: "글 옆 담기 / 사진 위 담기 / 비교함 1개와 2개 — 사이트 CSS 그대로", table: { head: ["상태", "무엇이 바뀌나"], rows: [
      ["기본", "글 옆: 흰 바탕, 잉크 선과 글, 높이 48px. 사진 위: 검정 35% 반투명 + 흐림, 흰 +, 36px 정사각(누르는 영역 44px)"],
      ["올림 hover", "글 옆: 잉크 바탕, 흰 글. 사진 위: 카드를 올리면 「+ 비교」 글이 펼쳐지고 바탕이 검정 60%. 터치 화면에서는 펼치지 않음(▶ 와 따로)"],
      ["초점 focus", "2px 잉크 테두리, 3px 띄움. 사진 위 담기는 초점만으로도 「+ 비교」로 펼쳐져 키보드로도 무엇인지 보여요"],
      ["누름 active", "따로 정하지 않음 — 올림과 같은 모양"],
      ["담음", "진한 초록 바탕, 흰 글(5.0:1), ✓ 담았어요. 사진 위는 초록 정사각 ✓"],
      ["비교함 1개", "「하나 더 담으면 나란히 비교할 수 있어요」, 비교하기 꺼짐, 모두 빼기 없음"],
      ["비교함 2 ~ 3개", "비교하기 켜짐(흰 바탕 잉크 글) → /doors/compare. 모두 빼기가 나타남. 3개가 차면 「하나를 빼고 담아 주세요」. 비교하기에 올리면 초록 바탕 + 잉크 글(7.8:1) — 11-27 고침(흰 바탕 고정 규칙에 덮이던 것, T31)"],
      ["사용 안 함", "비교함 1개일 때 비교하기 — 흰 15% 바탕, 흰 45% 글, aria-disabled(링크가 아님). 비어 있거나 엔터프라이즈 화면에서는 비교함을 숨김"],
    ] } },
    { id: "width", title: "폭 / 놓는 법", text: "비교함은 화면 아래 가운데에 떠 있어요(아래 22px). 높이 64px, 폭은 내용만큼이고 화면 폭 - 32px 를 넘지 않아요.", table: { head: ["폭", "놓는 법"], rows: [
      ["PC", "담은 사진 40px, 개수 + 안내 글 두 줄, 모두 빼기, 비교하기(높이 44px)"],
      ["폰 (767px 이하)", "안내 글을 숨기고 개수만. 사진 36px, 칸 사이 8px, 비교하기 좌우 14px"],
      ["담기 버튼", "글 옆은 디자인 상세 제목 줄, 사진 위는 카드 사진 오른쪽 위 12 ~ 16px"],
    ] } },
  ],
  guidelines: [
    { id: "keep", title: "담은 것을 기억", text: "다른 페이지로 가도 비교함이 그대로예요(이 브라우저에만 저장, localStorage opk-compare)." },
    { id: "sibling", title: "카드 링크와 겹치지 않게", dodont: [
      { ok: true, title: "카드 밖 형제 버튼", text: "+ 를 누르면 담기만 하고 상세로 넘어가지 않아요. 초록 점선이 상세로 가는 곳이에요.", demo: "compare-do-sibling", h: 300 },
      { ok: false, title: "링크 안 버튼", text: "카드 링크(a) 안에 버튼을 넣으면 담으려다 상세로 넘어가요. 버튼까지 점선 안에 들어가 있어요.", demo: "compare-dont-sibling", h: 300 },
    ] },
    { id: "next", title: "다음에 할 일을 알려 주기", text: "1개면 하나 더 담으라고, 2개면 비교해 보라고 — 비교함이 지금 무엇을 하면 되는지 말해요.", dodont: [
      { ok: true, title: "개수와 다음 할 일", text: "비교하기가 왜 꺼져 있는지 글이 알려 줘요.", demo: "compare-do-next", h: 120 },
      { ok: false, title: "개수만", text: "꺼진 비교하기만 보이면 고장 난 것처럼 보여요.", demo: "compare-dont-next", h: 120 },
    ] },
    { id: "board", title: "비교 화면(/doors/compare)", text: "「다른 점만 보기」를 켜면 값이 모두 같은 줄을 숨겨요. 폰은 한 화면에 두 칸(셋째는 살짝 보이고 한 칸씩 맞춰 넘김), 줄 이름은 줄 위에 한 번(옆으로 넘겨도 제자리), 사진이 위로 지나가면 헤더 아래에 「방식 / 이름」 띠가 따라와 옆으로 넘기면 같이 움직여요(11-25)." },
    { id: "lift", title: "비교함이 가리지 않게", text: "비교함이 떠 있는 동안 「맨 위로」 버튼은 비교함 위로 12px 비켜 가고, 페이지 끝도 비교함 높이만큼 여백을 둬요(--ctray-h)." },
  ],
  specParts: { ctg: "1, 2 담기 버튼", tray: "비교함", count: "4 개수와 안내", go: "6 비교하기" },
  specGroups: [{ key: "toggle", title: "담기 버튼" }, { key: "tray", title: "비교함 (1개 / 2개)" }],
  a11y: [
    ["담기 버튼", "aria-pressed, aria-label(「밀크 라인 비교함에 담기」)"],
    ["비교함", "role=region, aria-label=「비교함」, 개수는 「3개 중 2개 담음」으로 읽힘"],
    ["꺼진 비교하기", "aria-disabled — 링크가 아님"],
  ],
  findings: [
    { title: "11-24 고침: 담기 버튼 44px", text: "글 옆 담기 버튼 높이를 36 → 44px로 올렸어요. 카드 위 작은 버튼은 보이지 않는 44px 누르는 영역(::after)이 있어 그대로예요(custom-registry T18)." },
    { title: "11-26 고침: 문서 값을 사이트에 맞춤", text: "11-25 버튼 크기 체계(A 행동 48 / B 도구 40, 아이콘 36)에 따라 글 옆 담기는 48px, 카드 위 담기는 36px 이에요. 문서에 남아 있던 44px / 28px 을 실측 값으로 고쳤어요." },
    { title: "11-24 고침: 비교함 글 14px", text: "개수 줄(body 17px 물려받음)과 비교하기(옮겨 온 CSS 15px)를 보조 글 14px(text-sub)로 맞췄어요." },
  ],
}} />;
}
