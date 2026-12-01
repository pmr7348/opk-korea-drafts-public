import { DoDont, H2, P, PageHead, Preview, Table, TokenTable, Tk } from "@/components/ds/blocks";
import { tokensBy } from "@/content/ds/tokens";

export const metadata = { title: "모서리와 선" };

// 11-24 시각 QA: 버튼 견본이 140 × 88 상자로 그려져 버튼처럼 안 보이던 것 — 실제 버튼 높이(size-button 46px)
const btn: React.CSSProperties = { width: "auto", height: 46, padding: "0 28px", fontSize: 14, fontWeight: 700 };
const box = (style: React.CSSProperties, text: string) => (
  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 140, height: 88, fontSize: 13, color: "#111", ...style }}>{text}</span>
);

export default function Shape() {
  return (
    <>
      <PageHead k="Foundations / Radius and stroke" title="모서리와 선" desc="OPK는 직각이에요. 둥근 모양은 라디오와 점처럼 원이어야 하는 곳에만 쓰고, 칸과 칸은 1px 선으로 나눠요." />

      <H2 id="radius">모서리</H2>
      <TokenTable tokens={tokensBy("--opk-radius")} visual={(t) => <span style={{ display: "block", width: 40, height: 40, border: "1px solid #111", borderRadius: t.name.endsWith("full") ? 9999 : 0 }} />} />
      <P>
        SEED 부품의 둥근 모서리(r1 ~ r4)도 <code>opk-tokens.css</code> 의 SEED 연결에서 모두 0으로 바꿔요. 그래서 SEED 칩, 입력칸, 체크박스도 직각으로 그려져요.
      </P>

      <P>
        예외 하나: 앱 화면을 담은 휴대폰 목업은 실제 물건 모양대로 둥글게 그려요(11-25). 크기가 달라도 같은 모양이도록 비율로 — 틀 <code>12% / 5.6%</code>, 화면 <code>10% / 4.6%</code>(390 × 844 기준 약 47px / 39px). 대상: OPK 마스터 기기, 끝까지 책임 휴대폰, 사진 속 휴대폰 화면.
      </P>

      <H2 id="stroke">선</H2>
      <Preview label="왼쪽부터: 구분선(연함) / 입력칸 경계 / 묶음 위 진한 선 / 고른 표시(2px 잉크)">
        {box({ boxShadow: "inset 0 0 0 1px var(--opk-color-stroke-neutral-weak)" }, "stroke-neutral-weak")}
        {box({ boxShadow: "inset 0 0 0 1px var(--opk-color-stroke-field)" }, "stroke-field")}
        {box({ borderTop: "1px solid var(--opk-color-stroke-neutral-strong)" }, "stroke-neutral-strong")}
        {box({ boxShadow: "inset 0 0 0 2px var(--opk-color-stroke-neutral-strong)", background: "var(--opk-color-bg-brand-weak)" }, "고름")}
      </Preview>
      <Table
        head={["선", "토큰", "두께", "쓰는 곳"]}
        rows={[
          ["구분선", <Tk key="a" name="--opk-color-stroke-neutral-weak" />, "1px", "카드 칸, 표 줄"],
          ["격자선(장식)", <Tk key="g" name="--g-line" />, "1px", "화면에 고정된 세로 격자선. 흰 7% + difference — 흰 바탕에서 약 #EDEDED 로 구분선보다 연하게(11-25)"],
          ["입력 경계", <Tk key="b" name="--opk-color-stroke-field" />, "1px", "입력칸, 선택칸, 체크박스, 검색칸"],
          ["묶음 머리", <Tk key="c" name="--opk-color-stroke-neutral-strong" />, "1px", "구간 머리 아래, 표 위, 카드 묶음 위"],
          ["고른 것", <Tk key="d" name="--opk-color-stroke-neutral-strong" />, "2px", "고른 카드, 지금 탭 밑줄"],
          ["오류", <Tk key="e" name="--opk-color-stroke-critical" />, "1px", "잘못 입력한 칸"],
        ]}
      />

      <H2 id="elevation">그림자</H2>
      <P>OPK는 그림자로 층을 만들지 않아요. 층은 선과 바탕색(흰 / 회색 칸 / 검정 구간)으로 나눠요. 그림자는 서랍 메뉴, 휴대폰 틀처럼 화면 위에 떠 있는 것에만 약하게(8px 24px, 8%) 써요.</P>

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "직각과 1px 선", text: "카드, 버튼, 칩, 입력칸 모두 직각이에요.", demo: box({ boxShadow: "inset 0 0 0 1px #111", ...btn }, "상담 신청") },
          { ok: false, title: "둥근 알약 버튼", text: "둥근 모서리는 OPK 결과 맞지 않아요.", demo: box({ boxShadow: "inset 0 0 0 1px #111", borderRadius: 999, ...btn }, "상담 신청") },
          { ok: true, title: "층은 선과 바탕으로", text: "회색 칸(bg-neutral-weak)이나 진한 선으로 묶음을 나눠요." },
          { ok: false, title: "카드마다 그림자", text: "그림자가 겹치면 화면이 무거워지고 격자선이 흐려져요." },
        ]}
      />
    </>
  );
}
