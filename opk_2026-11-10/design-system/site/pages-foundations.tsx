import type { ReactNode } from "react";
import { Badge, Button, CheckList, TextLink } from "@/design-system/custom";
import { Code, DoDont, Example, H2, H3, Note, P, PageHead, Swatch, Table } from "./blocks";

/*
 * 파운데이션 상세 — SEED Foundations(Overview / Design Token / Color / Typography / Layout / Radius / Spacing / Motion / Writing)
 * / Montage(Base material) 구성 참고. 페이지마다: 원칙 → 토큰 → 쓰는 법(코드) → 이렇게 / 이렇게 말고 → 접근성 / 사이트 연결
 */

const Ul = ({ items }: { items: ReactNode[] }) => (
  <ul className="dsx-ul">
    {items.map((t, i) => (
      <li key={i}>{t}</li>
    ))}
  </ul>
);
const Tok = ({ rows }: { rows: [string, string, string][] }) => <Table head={["토큰", "값", "쓰는 곳"]} mono={[0]} rows={rows} />;

/* ═════════ 색 ═════════ */
const PAL: [string, string, string, string][] = [
  ["gray-00", "#ffffff", "#151715", "흰 하나"],
  ["gray-100", "#f5f5f5", "#151715", "회색 면 하나"],
  ["gray-300", "#e1e1e1", "#151715", "구분 선"],
  ["gray-600", "#999999", "#fff", "비활성, 입력칸 선"],
  ["gray-800", "#555555", "#fff", "회색 글자 하나"],
  ["gray-1000", "#151715", "#fff", "블랙 하나"],
  ["green-100", "#eef5e7", "#151715", "연초록 바탕"],
  ["green-500", "#6eb92b", "#151715", "점, 선, 어두운 바탕 글"],
  ["green-700", "#478419", "#fff", "흰 바탕 초록 글"],
  ["red-600", "#e5484d", "#fff", "오류"],
];
export function Color() {
  return (
    <>
      <PageHead en="Color" title="색" desc="한 계열은 한 값. 블랙도, 회색 글자도, 회색 면도 하나씩이에요. 단계는 눈으로 확실히 구분될 때만 나눠요." />
      <div className="dsx-kv">
        <div><small>원색</small><b>21 → 10개</b></div>
        <div><small>사이트 글자 색</small><b>32 → 13개</b></div>
        <div><small>사이트 선 색</small><b>20 → 12개</b></div>
        <div><small>사이트 주요 바탕 색</small><b>7개</b></div>
      </div>

      <H2 id="criteria">기준</H2>
      <Table
        head={["기준", "뜻", "그래서"]}
        rows={[
          ["1. 한 계열은 한 값", "눈으로 구분되지 않는 비슷한 색을 따로 두지 않아요", "블랙 #151715 / #121412 / #111 / #000 / #171b16 → #151715 하나"],
          ["2. 단계 사이 대비 1.5배 이상", "단계를 나누려면 서로 확실히 달라 보여야 해요", "#555 와 #666 은 1.3배 → 회색 글자는 #555 하나. 위계는 크기, 굵기로"],
          ["3. 읽는 글자는 4.5 : 1 이상", "흰 바탕에서도, 회색 면, 어두운 구간에서도", "#999 글자(2.85) → #555, 초록 글자 #4a8a1a(4.25) → #478419(4.58)"],
          ["4. 바탕은 하는 일로", "기본 / 구분 / 반전 세 가지, 회색 면은 하나", "#efefef / #e1e1e1 면 → #f5f5f5"],
          ["5. 선은 하는 일로", "구분 / 자리 / 강조 세 가지", "구분 #e1e1e1, 입력칸 자리 #999, 선택 / 표 머리 #151715"],
          ["6. 초록은 점과 선, 글자는 진초록", "넓은 면 X — 예외 한 곳: 회사 페이지 숫자 구간(브랜드 강조, 11-26 결정)", "어두운 바탕 글자도 기본 초록 #6eb92b (7.4 : 1) — 연한 초록 #a9dc7b 따로 두지 않음"],
        ]}
      />

      <H2 id="text">글자</H2>
      <P>읽는 글은 두 단계예요. 단계 사이 대비가 2.4배라 한눈에 구분돼요. 비활성은 읽지 않아도 되는 글에만 써요.</P>
      <Table
        head={["단계", "흰 바탕", "회색 면", "어두운 구간", "쓰는 곳"]}
        rows={[
          ["강", "#151715 (18.0)", "#151715 (16.5)", "흰 100% (18.0)", "제목, 강조, 버튼, 메뉴"],
          ["중", "#555 (7.5)", "#555 (6.8)", "흰 62% (7.5)", "본문, 설명, 출처, 캡션 — 크기로 나눠요"],
          ["비활성", "#999 (2.9)", "#999", "흰 35%", "비활성, 입력칸 자리 글 (읽는 글 X)"],
          ["초록", "#478419 (4.6)", "#478419", "#6eb92b (7.4)", "영문 라벨, 번호, 체크"],
          ["오류", "#e5484d", "#e5484d", "-", "입력 오류"],
        ]}
      />
      <div className="dsx-tier">
        <div style={{ background: "#fff" }}>
          <b style={{ color: "#151715" }}>제목은 블랙</b>
          <span style={{ color: "#555" }}>본문과 설명은 #555 로 읽어요.</span>
          <small style={{ color: "#555" }}>출처, 캡션도 #555 — 13px 로 작게</small>
        </div>
        <div style={{ background: "#151715" }}>
          <b style={{ color: "#fff" }}>제목은 흰색</b>
          <span style={{ color: "rgba(255,255,255,.62)" }}>본문과 설명은 흰 62%</span>
          <small style={{ color: "rgba(255,255,255,.62)" }}>출처, 캡션도 흰 62% — 작게</small>
        </div>
      </div>
      <div className="dsx-sws">
        <Swatch name="--opk-color-fg-neutral" value="#151715" note="강" />
        <Swatch name="--opk-color-fg-neutral-muted" value="#555555" note="중" />
        <Swatch name="--opk-color-fg-disabled" value="#999999" note="비활성" />
        <Swatch name="--opk-color-fg-placeholder" value="#999999" note="입력칸 자리 글" />
        <Swatch name="--opk-color-fg-brand" value="#478419" note="초록 글" />
        <Swatch name="--opk-color-fg-critical" value="#e5484d" note="오류" />
        <Swatch name="--opk-color-fg-neutral-inverted" value="#ffffff" note="어두운 구간 강" dark />
        <Swatch name="--opk-color-fg-neutral-inverted-muted" value="흰 62%" note="어두운 구간 중" dark />
        <Swatch name="--opk-color-fg-brand-inverted" value="#6eb92b" note="어두운 구간 초록 글" dark />
      </div>
      <Note>SEED 이름과 맞추려고 남겨 둔 <code>fg-neutral-subtle</code>, <code>fg-neutral-inverted-subtle</code> 은 각각 중 단계와 같은 값이에요. 새 화면에서는 쓰지 않아요.</Note>

      <H2 id="bg">바탕</H2>
      <Table
        head={["하는 일", "값", "토큰"]}
        mono={[2]}
        rows={[
          ["기본", "#ffffff", "--opk-color-bg-layer-default"],
          ["구분 — 회색 면, 칩, 사진 자리", "#f5f5f5", "--opk-color-bg-neutral-weak"],
          ["반전 — 어두운 구간", "#151715", "--opk-color-bg-neutral-inverted"],
          ["채움 — 버튼, 고른 칩", "#151715", "--opk-color-bg-neutral-solid"],
          ["초록 — 체크 원, 점 / 연초록 배지", "#6eb92b / #eef5e7", "--opk-color-bg-brand-solid / -weak"],
          ["사진 위 유리 — 버튼 / 배지", "흰 20% / 블랙 35%", "--opk-glass-button-bg / --opk-glass-badge-bg"],
        ]}
      />
      <P>어두운 구간과 채운 버튼은 같은 블랙이에요. 이름이 둘인 건 하는 일이 달라서예요(구간 / 버튼). 누르거나 올렸을 때도 색을 바꾸지 않고 화살표 움직임으로 알려요.</P>

      <H2 id="line">선</H2>
      <Table
        head={["하는 일", "값", "토큰"]}
        mono={[2]}
        rows={[
          ["구분 — 카드, 목록 줄, 표 줄 (정보 없음)", "#e1e1e1", "--opk-color-stroke-neutral-weak"],
          ["자리 — 비어 있어도 보여야 하는 입력칸, 체크박스 네모", "#999 (2.85)", "--opk-color-stroke-neutral-muted"],
          ["강조 — 선택됨, 표 머리, 목록 맨 위", "#151715", "--opk-color-stroke-neutral-contrast"],
          ["어두운 구간 구분, 유리 테두리", "흰 14%", "--opk-color-stroke-neutral-inverted"],
          ["초록 선 / 오류 선", "#6eb92b / #e5484d", "--opk-color-stroke-brand-solid / critical-solid"],
          ["키보드 초점", "#151715 2px", "--opk-color-stroke-focus-ring"],
        ]}
      />

      <H2 id="palette">원색 10개</H2>
      <div className="dsx-ramp">
        {PAL.map(([k, v, c, n]) => (
          <div key={k} style={{ background: v, color: c }}>
            <b>{k}</b>
            {v}
            <span style={{ opacity: 0.8 }}>{n}</span>
          </div>
        ))}
      </div>

      <H2 id="merged">합친 값</H2>
      <Table
        head={["예전", "지금", "왜", "사이트 점검 (폰)"]}
        rows={[
          ["#121412, #111, #000, #171b16, #0f110f", "#151715", "블랙 계열 — 서로 1.03 ~ 1.17배, 눈으로 구분 안 됨", "어두운 바탕 6가지 → 1"],
          ["#333, #666, #999 (읽는 글)", "#555", "회색 글자 하나. #999 는 대비 부족", "약 1만 6천 자"],
          ["흰 35 ~ 88% 열세 가지", "흰 100% / 62%", "흰 바탕 글자와 같은 대비 단계", "약 6,400 자"],
          ["#efefef, #e1e1e1 (면)", "#f5f5f5", "회색 면 하나", "200여 곳"],
          ["#efefef, #ccc (선)", "#e1e1e1 / 입력칸만 #999", "선은 하는 일로", "500여 곳"],
          ["#a9dc7b, #6cbd45", "#6eb92b", "초록 하나", "-"],
          ["#4a8a1a", "#478419", "흰 바탕 4.5 : 1 넘기기", "약 2,200 자"],
        ]}
      />
      <Note>사이트 CSS 28개 파일, 약 3,600곳을 토큰으로 옮겼어요(2026-11-25). 남은 값은 마스터 앱 목업 화면, 재질 견본 색, 사진 위 떠 있는 카드(흰 90 ~ 95%)처럼 일부러 다르게 둔 곳이에요.</Note>

      <DoDont
        items={[
          { do: true, demo: <span style={{ display: "flex", gap: 4 }}><i style={{ width: 56, height: 60, background: "#151715" }} /><i style={{ width: 56, height: 60, background: "#151715" }} /></span>, t: "어두운 구간도 버튼도 블랙 하나" },
          { do: false, demo: <span style={{ display: "flex", gap: 4 }}><i style={{ width: 56, height: 60, background: "#151715" }} /><i style={{ width: 56, height: 60, background: "#121412" }} /><i style={{ width: 56, height: 60, background: "#171b16" }} /></span>, t: "구분도 안 되는 블랙 여러 개" },
          { do: true, demo: <span style={{ fontSize: 14 }}><b style={{ color: "#151715" }}>제목</b> <span style={{ color: "#555" }}>설명 #555</span></span>, t: "글자는 강 / 중 두 단계" },
          { do: false, demo: <span style={{ fontSize: 14 }}><span style={{ color: "#333" }}>#333</span> <span style={{ color: "#555" }}>#555</span> <span style={{ color: "#666" }}>#666</span> <span style={{ color: "#999" }}>#999</span></span>, t: "비슷한 회색 네 단계" },
        ]}
      />
      <H2 id="code">쓰는 법</H2>
      <Code lang="css" code={`/* 이렇게 — 하는 일 토큰 */\n.card p { color: var(--opk-color-fg-neutral-muted); }\n.dark { background: var(--opk-color-bg-neutral-inverted); color: var(--opk-color-fg-neutral-inverted); }\n.dark p { color: var(--opk-color-fg-neutral-inverted-muted); }\n\n/* 이렇게 말고 — 그때그때 숫자 */\n.card p { color: #666; }\n.dark { background: #121412; }\n.dark p { color: rgba(255, 255, 255, .78); }`} />
    </>
  );
}

/* ═════════ 글자 ═════════ */
const TYPE: [string, string, string, number, number, string][] = [
  ["구간 제목 (PC)", "--opk-text-section-title", "40", 40, 600, "-0.02em / 1.3"],
  ["구간 제목 (폰)", "--opk-text-section-title-mo", "28", 28, 600, "-0.02em / 1.3"],
  ["카드 제목", "--opk-font-size-t6", "18", 18, 600, "1.4"],
  ["구간 머리 설명", "--opk-text-desc", "18", 18, 400, "#555 / 1.6"],
  ["본문, 글 링크", "--opk-text-body", "16", 16, 400, "1.65 / 링크 600"],
  ["카드 설명, 칩", "--opk-text-sub", "14", 14, 400, "1.6"],
  ["영문 라벨", "--opk-text-label", "14", 14, 600, "대문자 / 진초록"],
  ["배지", "--opk-text-badge", "13", 13, 500, "사진 위 흰 글"],
  ["카드 라벨, 최소", "--opk-text-card-label", "12", 12, 600, "폰 최소 글자"],
];
export function Typography() {
  return (
    <>
      <PageHead en="Typography" title="글자" desc="영문은 Jost, 한글과 숫자는 Pretendard. 홈보다 큰 제목은 없고, 자간은 넓히지 않아요." />
      <H2 id="principle">원칙</H2>
      <Ul items={["크기는 태그(h2, h3)가 아니라 자리로 정해요. 구간 제목이면 어디서든 같은 크기.", "자간은 넓히지 않아요(양수 letter-spacing 금지). 큰 제목만 -0.02em 로 좁혀요.", "폰에서 글자는 12px 아래로 내려가지 않아요.", "굵기는 400 / 500 / 600 세 가지. 700 이상은 쓰지 않아요."]} />
      <H2 id="family">글꼴</H2>
      <Table
        head={["글자", "글꼴", "이유"]}
        rows={[
          ["영문 알파벳", "Jost (OPK Latin, 알파벳만)", "OPK 로고와 같은 기하 글꼴"],
          ["한글, 숫자, 문장부호", "Pretendard Variable", "숫자가 한글 사이에서 튀지 않게"],
          ["중문", "Noto Sans SC", "중문 글자가 있을 때만 받음"],
        ]}
      />
      <Code lang="css" code={`/* app/globals.css */
--opk-font: "OPK Latin", "Pretendard Variable", Pretendard, var(--font-noto-sc, "Noto Sans SC"), -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;`} />
      <H2 id="scale">크기 단계</H2>
      <P>12 / 14 / 16 / 18 / 22 / 28 / 36 / 48 / 64 단계만 써요. 아래는 자리별로 정한 역할 토큰이에요.</P>
      <div className="dsx-ts">
        {TYPE.map(([n, tok, px, fs, fw, more]) => (
          <div key={n}>
            <small>
              {n} / {px}px / {fw}
              <code>{tok}</code>
              {more}
            </small>
            <span style={{ fontSize: fs, fontWeight: fw, lineHeight: 1.3, letterSpacing: fs >= 28 ? "-0.02em" : 0, color: n.includes("라벨") ? "var(--opk-color-fg-brand)" : n.includes("설명") ? "var(--opk-color-fg-neutral-muted)" : undefined, textTransform: n === "영문 라벨" ? "uppercase" : undefined }}>
              {n === "영문 라벨" ? "Showroom" : n === "배지" ? "전시 예정" : "한 번 달면, 더는 신경 쓰지 않는 문"}
            </span>
          </div>
        ))}
      </div>
      <H2 id="heading-levels">제목 단계</H2>
      <P>제목은 자리로 크기를 정해요. 태그(h2, h3)와 상관없이 같은 자리면 같은 크기예요(11-26 사이트 전체 점검 뒤 정리).</P>
      <Table
        head={["자리", "PC", "폰", "토큰", "예"]}
        rows={[
          ["구간 제목", "40", "28", "t13 / t11", "「공간마다 어울리는 문이 달라요」"],
          ["큰 항목 목록 제목", "28", "22", "t11 / t8", "브랜드 연대기, 「매일 쓰면 느끼는 차이」"],
          ["소제목 — 카드, 칸 제목", "22", "18 ~ 19", "t8", "「세게 밀어도 끝에서 속도가 줄어요」, 쇼룸 띠 칸 제목"],
          ["카드 제목", "18", "18", "t6", "「퍼펙트 슬라이딩 도어」"],
        ]}
      />
      <Note>PC 에서 24, 20 으로 따로 놀던 소제목 3곳(공간 카드, 디자인 상세 「한눈에 보기」, 소식 목록)을 22 로 맞췄어요. 폰의 19px 는 사이트 22 단계(--fs-22)가 폰에서 19 → PC 24 로 커지도록 설계된 값이에요.</Note>

      <H2 id="seed-scale">SEED 단계</H2>
      <P>글자 크기 이름은 SEED 와 같아요(t2 = 12px …). OPK 는 그중 9단계만 쓰고, 64 는 OPK 확장이에요.</P>
      <Table
        head={["토큰", "px", "쓰는 곳", "사이트 점검 (폰)"]}
        mono={[0]}
        rows={[
          ["--opk-font-size-t2", "12", "카드 라벨, 배지 작은 글, 최소", "6.0%"],
          ["--opk-font-size-t3", "13", "사진 위 배지", "12.9%"],
          ["--opk-font-size-t4", "14", "카드 설명, 칩, 영문 라벨", "33.3%"],
          ["--opk-font-size-t5", "16", "본문, 버튼, 글 링크", "20.0%"],
          ["--opk-font-size-t6", "18", "카드 제목, 머리 설명", "9.7%"],
          ["--opk-font-size-t8", "22", "소제목", "3.7%"],
          ["--opk-font-size-t11", "28", "구간 제목 (폰)", "0.6%"],
          ["--opk-font-size-t13", "40", "구간 제목 (PC)", "3.3%"],
          ["--opk-font-size-t14 / t15", "48 / 64", "홈 큰 문구 (t15 는 OPK 확장)", "0.6%"],
        ]}
      />
      <Note>점검해 보니 글자는 이 단계 안에서 대부분(약 90%) 쓰이고 있어요. 단계 밖 크기(15, 17, 19, 20px 등)는 화면 폭에 따라 커지는 값이 폰에서 계산된 것이라, 줄바꿈을 확인하며 따로 맞춰요. 굵기는 11-26 에 사이트 전체를 400 / 500 / 600 세 가지로 맞췄어요(700 → 600 463곳, 300 → 400 93곳 …). 지도 앱 아이콘 글자는 로고라 예외.</Note>
      <H2 id="responsive">PC 에서 커지는 값</H2>
      <P>폰 기준 값에서 화면이 넓어지면 살짝 커져요. 사이트의 --fs-* 가 맡아요.</P>
      <Table
        head={["단계", "사이트 변수", "폰 → PC"]}
        mono={[1]}
        rows={[
          ["14", "--fs-14", "14 → 15"],
          ["16", "--fs-16", "16 → 17"],
          ["18", "--fs-18", "18 → 19"],
          ["22", "--fs-22", "19 → 24"],
          ["28", "--fs-28", "22 → 30"],
          ["48", "--fs-48", "32 → 52"],
        ]}
      />
      <H2 id="weight">굵기와 줄높이</H2>
      <Tok
        rows={[
          ["--opk-font-weight-regular", "400", "본문, 설명"],
          ["--opk-font-weight-medium", "500", "칩, 질문, 고르는 카드 제목"],
          ["--opk-font-weight-semibold", "600", "제목, 버튼, 라벨"],
          ["--opk-letter-spacing-title", "-0.02em", "28px 이상 제목"],
        ]}
      />
      <Table head={["글", "줄높이"]} rows={[["제목", "1.3"], ["카드 제목", "1.35 ~ 1.4"], ["본문", "1.6 ~ 1.75"], ["라벨", "1.2"]]} />
      <H2 id="grouping">글 묶음 간격</H2>
      <P>「작은 라벨 + 제목」은 바짝 붙여 한 덩어리로, 본문은 그보다 넓게, 다음 덩어리는 더 넓게.</P>
      <Example center={false} code={`<small>SHOWROOM</small>  → 4px →  <b>쇼룸 방문</b>  → 12px →  <p>설명</p>`}>
        <div>
          <small style={{ display: "block", fontSize: 12, fontWeight: 600, lineHeight: 1.2, color: "#4a8a1a" }}>SHOWROOM</small>
          <b style={{ display: "block", marginTop: 4, fontSize: 18, fontWeight: 600 }}>쇼룸 방문</b>
          <p style={{ margin: "12px 0 0", fontSize: 14, color: "#555" }}>8가지 방식을 실제 크기로 열어 볼 수 있어요.</p>
        </div>
      </Example>
      <DoDont
        items={[
          { do: true, demo: <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>문은 조용하게</span>, t: "큰 제목은 -0.02em 로 살짝 좁혀요" },
          { do: false, demo: <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: "0.2em" }}>SHOWROOM</span>, t: "영문 라벨도 자간을 넓히지 않아요" },
        ]}
      />
    </>
  );
}

/* ═════════ 간격 ═════════ */
const SPACE: [string, number, string][] = [
  ["--opk-dimension-x1", 4, "카드 라벨 → 제목"],
  ["--opk-dimension-x1_5", 6, "칩 사이, 링크 글 → 화살표"],
  ["--opk-dimension-x2", 8, "구간 라벨 → 제목, 버튼 글 → 화살표"],
  ["--opk-dimension-x3", 12, "카드 제목 → 본문"],
  ["--opk-dimension-x4", 16, "제목 → 설명, 사진 끝 → 배지"],
  ["--opk-dimension-x5", 20, "폰 좌우 여백"],
  ["--opk-dimension-x6", 24, "신청서 제목 → 내용, 버튼 좌우"],
  ["--opk-dimension-x8", 32, ""],
  ["--opk-dimension-x10", 40, ""],
  ["--opk-dimension-x12", 48, "구간 머리 → 내용 (이상)"],
  ["--opk-dimension-x16", 64, "자주 묻는 질문 왼쪽 ↔ 오른쪽"],
  ["--opk-dimension-x18", 72, "폰 구간 위아래"],
  ["--opk-dimension-x24", 96, "신청서 단계 → 단계"],
  ["--opk-dimension-x30", 120, "PC 구간 위아래"],
  ["--opk-dimension-x36", 144, "폰 구간 글 → 다음 구간 글"],
  ["--opk-dimension-x60", 240, "PC 구간 글 → 다음 구간 글"],
];
export function Spacing() {
  return (
    <>
      <PageHead en="Spacing" title="간격" desc="4 단위로 쌓고, 가까운 것은 바짝, 다른 덩어리는 넓게. 구간 리듬은 폰 72 / PC 120 으로 모든 페이지가 같아요." />
      <H2 id="principle">원칙</H2>
      <Ul items={["간격이 관계를 말해요. 붙어 있으면 한 덩어리, 떨어져 있으면 다른 이야기.", "구간별로 따로 보정하지 않고 공통값을 써요.", "여백은 등장 효과가 끝난 뒤에 재요(움직이는 중에 재면 틀려요)."]} />
      <H2 id="scale">간격 단계</H2>
      <div className="dsx-sp">
        {SPACE.map(([t, v, n]) => (
          <div key={t}>
            <span>
              <code>{t}</code> {v}px
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <i style={{ width: Math.min(v * 2, 480) }} />
              {n}
            </span>
          </div>
        ))}
      </div>
      <H2 id="roles">역할 토큰</H2>
      <Tok
        rows={[
          ["--opk-space-label-title", "8", "영문 라벨 → 구간 제목"],
          ["--opk-space-title-desc", "16", "구간 제목 → 설명"],
          ["--opk-space-head-content", "48", "구간 머리 → 내용"],
          ["--opk-space-gutter", "20", "폰 좌우"],
          ["--opk-space-section-mo", "72", "폰 구간 위아래"],
          ["--opk-space-section", "120", "PC 구간 위아래"],
          ["--opk-space-form-head", "24", "신청서 단계 제목 → 내용"],
          ["--opk-space-form-step", "96", "신청서 단계 → 단계"],
          ["--opk-space-photo-badge", "16", "사진 끝 → 배지"],
        ]}
      />
      <H2 id="rhythm">구간 리듬</H2>
      <Table
        head={["", "폰", "PC"]}
        rows={[
          ["구간 위아래", "72", "120"],
          ["구간 글 → 다음 구간 글", "144", "240"],
          ["머리 → 내용", "48", "48 이상"],
          ["카드 사이", "12 ~ 16", "16 ~ 24"],
        ]}
      />
      <H2 id="tap">누르는 곳</H2>
      <P>보이는 크기가 작아도 누르는 곳은 44px 이상이에요. 보이지 않는 덧영역(::after)으로 넓혀요. 11-26 폰 점검에서 44 보다 작던 117개(필터, 탭, 계산기 토글, 화살표, 경로, 바닥 링크 …)를 모두 맞췄어요.</P>
      <Tok
        rows={[
          ["--opk-size-tap", "44px", "모든 누르는 것의 최소 (보이지 않는 덧영역 포함)"],
          ["--opk-size-button", "48px", "알약 버튼"],
          ["--opk-size-button-sm", "40px", "작은 알약 버튼"],
          ["--opk-size-play", "36px", "사진 위 ▶ (누르는 곳 44)"],
          ["--opk-size-badge / --opk-size-chip", "28 / 26px", "배지, 정보 칩 (누를 수 없음)"],
        ]}
      />
      <DoDont
        items={[
          { do: true, t: "같은 자리 간격은 모든 페이지가 같은 값(72 / 120)" },
          { do: false, t: "구간마다 눈대중으로 88, 104, 132 … — 페이지마다 리듬이 달라져요" },
        ]}
      />
    </>
  );
}

/* ═════════ 레이아웃 ═════════ */
export function Layout() {
  return (
    <>
      <PageHead en="Layout" title="레이아웃" desc="본문 폭, 좌우 여백, 화면 나눔. 폰은 한 줄씩 크게, PC 는 넓게 펼쳐요." />
      <H2 id="breakpoints">화면 나눔</H2>
      <Table
        head={["이름", "폭", "바뀌는 것"]}
        rows={[
          ["폰", "~ 760", "카드 한 줄 하나, 고르는 카드 가로형, 표 → 카드"],
          ["태블릿", "761 ~ 900", "메뉴가 전체 화면 메뉴로, 구간 위아래 72"],
          ["작은 PC", "901 ~ 1024", "두 단 → 한 단 일부"],
          ["PC", "1025 ~", "구간 제목 40, 구간 위아래 120"],
        ]}
      />
      <P>사이트 CSS 에서 가장 많이 쓰는 나눔은 900(59곳)과 760(41곳)이에요. 새 화면도 이 두 값을 써요.</P>
      <H2 id="container">본문 폭</H2>
      <Table
        head={["", "값"]}
        rows={[
          ["본문 최대 폭", "1280 + 좌우 여백"],
          ["좁은 글 폭", "860 (방침, 긴 글)"],
          ["좌우 여백", "폰 20 / PC clamp(20, 5vw, 104)"],
          ["첫 화면 사진, 푸터", "화면 끝까지"],
        ]}
      />
      <H2 id="patterns">배치 규칙</H2>
      <Ul
        items={[
          "자주 묻는 질문은 왼쪽 제목(설명) 4 : 오른쪽 질문 7, 사이 64 — 모든 페이지 같은 배치.",
          "바탕색으로 이미 나뉜 구간 사이에는 선을 넣지 않아요.",
          "붙는 막대(sticky)는 머리 바로 밑에 틈 없이, 등장 효과 없이.",
          "폰에서 가로 넘침은 0. 가로로 미는 줄은 끝을 흐리게 해 더 있다는 걸 보여 줘요.",
          "혼자 남은 카드는 한 칸을 다 써요(빈 칸 X).",
        ]}
      />
    </>
  );
}

/* ═════════ 모서리 ═════════ */
export function Radius() {
  return (
    <>
      <PageHead en="Radius" title="모서리" desc="둘뿐이에요. 상자는 직각, 누르는 것은 끝까지 둥글게. 둥근 모양이 「누를 수 있다」는 신호가 돼요." />
      <H2 id="tokens">토큰</H2>
      <Tok rows={[["--opk-radius-none", "0", "카드, 입력칸, 상자, 사진, 표, 체크박스"], ["--opk-radius-full", "999px", "버튼, 고르는 칩, 배지, ▶, 체크 원, 아이콘 원"]]} />
      <Example bg="gray" code={`border-radius: var(--opk-radius-none);\nborder-radius: var(--opk-radius-full);`}>
        <div style={{ width: 160, height: 100, background: "#fff", outline: "1px solid #e1e1e1", display: "grid", placeItems: "center", fontSize: 13, color: "#555" }}>radius-none</div>
        <div style={{ height: 48, padding: "0 24px", background: "#151715", color: "#fff", borderRadius: 999, display: "grid", placeItems: "center", fontSize: 13 }}>radius-full</div>
      </Example>
      <H2 id="exceptions">예외</H2>
      <Table head={["예외", "이유"]} rows={[["앱 목업(휴대폰 틀, 앱 화면)", "실제 기기처럼 둥글게 — 틀 12% / 5.6%, 화면 10% / 4.6%"], ["재질 견본 원", "실제 색 견본 모양"]]} />
      <DoDont
        items={[
          { do: true, demo: <Button variant="line">더 보기</Button>, t: "누르는 것은 알약" },
          { do: false, demo: <span style={{ padding: "12px 20px", border: "1px solid #151715", borderRadius: 8, fontWeight: 600 }}>더 보기</span>, t: "8px 같은 중간 둥글기 — 상자도 버튼도 아닌 모양" },
          { do: true, demo: <span style={{ display: "block", width: 140, height: 90, background: "#fff", outline: "1px solid #e1e1e1" }} />, t: "카드는 직각" },
          { do: false, demo: <span style={{ display: "block", width: 140, height: 90, background: "#fff", outline: "1px solid #e1e1e1", borderRadius: 16 }} />, t: "둥근 카드 — 누를 수 있는 버튼처럼 보여요" },
        ]}
      />
    </>
  );
}

/* ═════════ 선과 그림자 ═════════ */
export function Elevation() {
  return (
    <>
      <PageHead en="Line & Elevation" title="선과 그림자" desc="높낮이는 그림자 대신 바탕색과 선 하나로 나눠요. 화면은 평평하고, 사진만 깊이를 가져요." />
      <H2 id="principle">원칙</H2>
      <Ul items={["견본, 카드, 버튼에 그림자를 쓰지 않아요.", "나눌 때는 약한 수단부터: 간격 → 바탕색 → 선 하나.", "바탕색으로 이미 나뉘면 선을 더하지 않아요. 회색 바탕 위 흰 카드에는 선이 없어요."]} />
      <H2 id="lines">선</H2>
      <Tok
        rows={[
          ["--opk-color-stroke-neutral-weak", "1px #e1e1e1", "카드, 목록 줄, 구분선"],
          ["--opk-color-stroke-neutral-contrast", "1px #151715", "자주 묻는 질문 맨 위, 표 머리 아래"],
          ["--opk-color-stroke-neutral-contrast", "2px #151715", "고른 카드 (outline, 배율에 따라 사라지지 않게)"],
          ["--opk-color-stroke-brand-solid", "2px #6eb92b", "지금 보는 메뉴, 강조 선"],
        ]}
      />
      <H2 id="table">표</H2>
      <P>엔터프라이즈 「OPK를 쓰기 전과 후」 결 — 바깥 테두리, 세로 선, 굵은 구분선 없이 칠한 칸 또는 옅은 선 하나만.</P>
      <H2 id="layers">겹치는 것</H2>
      <Table head={["겹치는 것", "나누는 법"]} rows={[["사진 위 버튼, 배지", "유리(흐림 10) — 사진 위 유리 참고"], ["메뉴, 바텀시트", "흰 바탕 + 뒤 어둡게"], ["붙는 막대", "흰 바탕 92% + 흐림 12, 아래 선 1px"]]} />
      <DoDont
        items={[
          { do: true, demo: <span style={{ display: "block", width: 140, height: 90, background: "#fff" }} />, t: "회색 바탕 위 흰 카드 — 선 없이" },
          { do: false, demo: <span style={{ display: "block", width: 140, height: 90, background: "#fff", boxShadow: "0 12px 30px -10px rgba(0,0,0,.25)" }} />, t: "그림자로 띄우기" },
        ]}
      />
    </>
  );
}

/* ═════════ 사진 위 유리 ═════════ */
export function Photo() {
  return (
    <>
      <PageHead en="On photo" title="사진 위 유리" desc="사진 위에 올리는 버튼과 배지는 칠하지 않고 흐린 유리로. 사진이 주인공으로 남아요." />
      <H2 id="glass">유리 두 가지</H2>
      <Example bg="photo" code={`<Button variant="glass" arrow>쇼룸 둘러보기</Button>\n<Badge>전시 예정</Badge>`}>
        <Button variant="glass" arrow>
          쇼룸 둘러보기
        </Button>
        <Badge>전시 예정</Badge>
      </Example>
      <Table
        head={["", "바탕", "흐림", "선", "글"]}
        rows={[
          ["버튼 (누를 수 있음)", "흰 20% → 올리면 30%", "10", "흰 10%", "흰 16 / 600"],
          ["배지, ▶ (정보)", "검정 35%", "10", "흰 10%", "흰 13 / 500, 그림자 없음"],
        ]}
      />
      <H2 id="tokens">토큰</H2>
      <Tok
        rows={[
          ["--opk-glass-button-bg", "rgba(255, 255, 255, 0.2)", "유리 버튼"],
          ["--opk-glass-button-bg-hover", "rgba(255, 255, 255, 0.3)", "유리 버튼 올림"],
          ["--opk-glass-badge-bg", "rgba(21, 23, 21, 0.35)", "배지, ▶"],
          ["--opk-glass-line", "rgba(255, 255, 255, 0.14)", "유리 테두리"],
          ["--opk-glass-card-bg", "rgba(255, 255, 255, 0.94)", "사진 위에 떠 있는 흰 카드 (예전 90 / 92 / 94 / 95% 다섯 가지 → 하나)"],
          ["--opk-glass-blur", "10px", "흐림"],
          ["--opk-space-photo-badge", "16px", "사진 끝 → 배지"],
        ]}
      />
      <H2 id="placement">자리</H2>
      <Ul items={["배지는 사진 끝에서 16 안쪽. 글은 둥근 끝에서 12 이상.", "▶ 는 왼쪽 아래, 배지는 오른쪽 아래 — 가운데선을 맞춰요.", "사진 위 글이 있으면 아래쪽을 어둡게 하는 그러데이션 위에 흰 글."]} />
      <H2 id="tags">사진 위 꼬리표</H2>
      <P>사진 위에 올리는 짧은 글은 모두 같은 유리 알약이에요(검정 35%, 높이 28, 흰 글 13 / 500, 사진 끝 16 안쪽). 하는 일만 달라요.</P>
      <Table
        head={["종류", "예", "규칙"]}
        rows={[
          ["출처 표시 — 쓰지 않음", "AI 연출 이미지", "11-26 다솜님 결정으로 사이트에서 뺌 (AiBadge 는 남겨 두고 그리지 않음)"],
          ["정보 꼬리표", "전시 예정, 거실, 웜 톤, 01 가격, Before / After, 3D", "한두 단어. 사진 하나에 두 개까지"],
          ["예외 — 그림 설명", "분해도 「01 프레임」, 시스템 구성도 「골조」, 그림 속 「문짝이 모이는 옆 벽」", "사진이 아니라 도면 / 3D 위 이름표라 이 규칙 밖"],
          ["예외 — 썸네일 라벨", "갤러리 작은 사진 「디자인 / 유리 / 손잡이」", "작은 썸네일용 24 / 12"],
        ]}
      />
      <Note>11-26 폰 재검수에서 크기가 24 ~ 30, 글 12 로 달랐던 꼬리표(홈 무드보드, 파트너 / 자료실 / 쇼룸 표시, 쇼룸 시간표, 디자인 상세 공간 예시)를 28 / 13 으로 맞췄어요. 지금 사이트 116개가 같은 모양이에요.</Note>
      <H2 id="ai">AI 연출 이미지 (쓰지 않음)</H2>
      <P>11-26 다솜님 결정으로 사진 위 「AI 연출 이미지」 출처 배지를 사이트 전체에서 뺐어요. 공장, 사람 얼굴이 드러나는 AI 사진은 계속 쓰지 않아요. 배지를 다시 써야 하면 design-system/custom/badge.tsx 의 AiBadge 주석을 되살리면 모든 자리에서 한 번에 켜져요.</P>
      <DoDont
        items={[
          { do: true, demo: <span style={{ display: "flex", padding: 20, background: "#9a9a95 url(/media/showroom/sr-homevisit.webp) center/cover" }}><Button variant="glass">둘러보기</Button></span>, t: "유리 버튼" },
          { do: false, demo: <span style={{ display: "flex", padding: 20, background: "#9a9a95 url(/media/showroom/sr-homevisit.webp) center/cover" }}><span className="ods-btn" style={{ background: "#fff", color: "#151715" }}>둘러보기</span></span>, t: "흰 채움 버튼 — 사진 밝기에 따라 버튼만 떠 보여요" },
        ]}
      />
    </>
  );
}

/* ═════════ 아이콘 ═════════ */
export function Iconography() {
  return (
    <>
      <PageHead en="Iconography" title="아이콘" desc="아이콘은 적게. 화살표와 체크, 재생 정도만 쓰고, 뜻은 글이 말해요." />
      <H2 id="set">쓰는 아이콘</H2>
      <Table
        head={["아이콘", "뜻", "규칙"]}
        rows={[
          ["→", "페이지 안 다른 화면으로", "버튼, 글 링크 끝. 올리면 3px 오른쪽"],
          ["↗", "바깥 사이트로", "새 창이면 글에도 밝혀요"],
          [<CheckList key="c" items={[""]} />, "조건, 장점", "원 바탕 없이 진초록 선 14 / 16"],
          ["▶ / ■", "3D 영상 재생 / 멈춤", "사진 위 36px 유리 원"],
          ["+", "펼치기 (자주 묻는 질문)", "열리면 45도 돌아 ×"],
        ]}
      />
      <H2 id="style">모양</H2>
      <Ul items={["선 아이콘, 선 굵기 1.4 ~ 1.5, 끝 둥글게(round).", "글과 같은 색(currentColor). 초록은 체크에만.", "SEED 부품 안 아이콘은 당근 monochrome 아이콘(@karrotmarket/react-monochrome-icon)."]} />
      <DoDont
        items={[
          { do: true, demo: <TextLink href="#">포켓도어 자세히</TextLink>, t: "화살표 하나로 「넘어간다」만" },
          { do: false, demo: <span style={{ fontWeight: 600 }}>📞 상담 신청 →</span>, t: "앞뒤로 아이콘 두 개, 이모지" },
        ]}
      />
    </>
  );
}

/* ═════════ 움직임 ═════════ */
export function Motion() {
  return (
    <>
      <PageHead en="Motion" title="움직임" desc="움직임은 정보를 보태는 곳에만. 카드에 올리면 사진만 살짝 커지고, 3D 영상은 원할 때만 재생해요." />
      <H2 id="principle">원칙</H2>
      <Ul items={["천천히 시작해 부드럽게 멈춰요 — 문이 닫히는 느낌.", "움직임이 정보를 가리지 않게. 저절로 재생하는 영상은 실사를 가려요.", "움직임 줄이기 설정을 켠 사람에게는 모두 꺼요."]} />
      <H2 id="tokens">토큰</H2>
      <Tok
        rows={[
          ["--opk-timing-function-zoom", "cubic-bezier(0.2, 0.75, 0.2, 1)", "사진 확대, 등장"],
          ["--opk-duration-d4", "0.2s", "버튼 색 바뀜"],
          ["--opk-duration-d5", "0.25s", "화살표 밀림"],
          ["--opk-duration-zoom", "1.2s", "카드 사진 확대"],
          ["--opk-scale-zoom", "1.05", "카드 사진 확대 배율"],
        ]}
      />
      <H2 id="patterns">어디서</H2>
      <Table
        head={["어디", "움직임", "값"]}
        rows={[
          ["카드 올림", "사진만 1.05 (테두리, 그림자, 떠오름 없음)", "1.2s ease-out"],
          ["버튼, 글 링크 올림", "화살표 3px 오른쪽", "0.25s"],
          ["구간 등장", "아래에서 살짝 올라오며 나타남 (붙는 막대 X)", "data-rv"],
          ["푸터 「Open slowly. Close softly.」", "벌어진 글자가 모이며 나타남", "2.4s"],
          ["문 3D 열림", "PC 는 올리면, 폰은 ▶ 를 눌러야 재생", "0.9배속, 화면 밖이면 멈춤"],
        ]}
      />
      <DoDont
        items={[
          { do: true, t: "▶ 를 눌러야 3D — 사용자가 고를 때만" },
          { do: false, t: "화면 가운데 오면 저절로 3D — 실사를 볼 수 없어요" },
        ]}
      />
      <Note>@media (prefers-reduced-motion: reduce) 에서는 영상, 확대, 등장 효과를 모두 끄고 사진만 보여요.</Note>
    </>
  );
}

/* ═════════ 글쓰기 ═════════ */
export function Writing() {
  return (
    <>
      <PageHead en="Writing" title="글쓰기" desc="화면 문구도 디자인 시스템이에요. 「기술자가 쇼룸에서 고객에게 직접 설명하는 말」 — 과장 없이, 고객 눈높이로." />
      <H2 id="voice">목소리</H2>
      <Table head={["목소리", "뜻", "예"]} rows={[["믿음직스럽게", "사실과 근거로", "「부드럽게 닫혀요」보다 「끝에서 속도를 줄여 천천히 멈춰요」"], ["이해하기 쉽게", "중학생도 아는 말로", "「개구부」 대신 「문이 들어갈 자리」(소비자)"], ["명료하게", "궁금한 것부터", "가격, 기간, 공사 범위를 먼저"]]} />
      <H2 id="tone">말투 — 누가 읽나</H2>
      <Table head={["", "소비자 B2C", "파트너 B2B"]} rows={[["경로", "/, /doors, /brand, /showroom", "/enterprise"], ["기본 말투", "해요체", "하십시오체 + 표는 명사형"], ["버튼", "상담 신청", "파트너 문의, 규격표 받기"], ["용어", "생활 말, 풀어 쓰기", "업계 용어 그대로"]]} />
      <H2 id="ui">화면 요소별</H2>
      <Table
        head={["요소", "규칙"]}
        rows={[
          ["버튼, 링크", "무엇을 하는지 + 대상, 명사형 2 ~ 8자. 「확인」 「자세히 보기」 단독 X. 같은 동작은 사이트 어디서든 같은 말"],
          ["오류", "무엇을 어떻게 고치면 되는지 — 「01로 시작하는 10~11자리 번호를 적어 주세요」"],
          ["사진 대체 문구", "무엇이 보이는지. AI 사진도 내용으로"],
          ["없는 값", "지어내지 않아요. 가 데이터로 두고 장부에 적어요"],
        ]}
      />
      <H2 id="ban">쓰지 않는 표현</H2>
      <DoDont
        items={[
          { do: true, t: "투명 / 샤틴 / 브론즈 — 단어를 늘어놓을 땐 「 / 」나 쉼표" },
          { do: false, t: "투명·샤틴·브론즈 — 가운뎃점(·)은 화면 문구에 쓰지 않아요(AI-01)" },
          { do: true, t: "쇼룸에서 직접 밀어 보세요." },
          { do: false, t: "감성을 담은 공간의 완성 — 정보 없는 꾸밈말(AI-04)" },
        ]}
      />
      <Note>전체 규칙: <code>docs/ux-writing/guide.md</code>, 용어: <code>docs/ux-writing/terms.md</code>. 검사: <code>copy-lint</code>.</Note>
    </>
  );
}
