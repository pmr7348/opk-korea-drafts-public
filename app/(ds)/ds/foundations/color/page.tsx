import { Callout, ColorTable, DoDont, H2, H3, P, PageHead, Table } from "@/components/ds/blocks";
import { contrast, short, tokensBy } from "@/content/ds/tokens";

export const metadata = { title: "색" };

function Palette({ prefix, main }: { prefix: string; main?: string }) {
  const n = tokensBy(prefix).length;
  // 11-24 시각 QA: 마지막 줄에 2칸만 남던 것 — 개수가 딱 나뉘는 열 수로(10 → 5열, 12 → 6열)
  const cols = n % 6 === 0 ? 6 : n % 5 === 0 ? 5 : n % 4 === 0 ? 4 : 6;
  return (
    <ul className="ds-swatches" style={{ "--sw-cols": cols, "--sw-cols-m": n % 3 === 0 ? 3 : 2 } as React.CSSProperties}>
      {tokensBy(prefix).map((t) => (
        <li key={t.name} className={t.name.endsWith(main ?? "~") ? "main" : undefined}>
          <span style={{ background: `var(${t.name})` }} />
          <b>{short(t.name).replace("color-palette-", "")}</b>
          <small>{t.value}</small>
          <small>{contrast(t.value)?.toFixed(2)}:1</small>
        </li>
      ))}
    </ul>
  );
}

const pair = (fg: string, bg: string, text: string) => (
  <span style={{ display: "inline-flex", alignItems: "center", height: 44, padding: "0 16px", background: bg, color: fg, fontWeight: 700, fontSize: 14 }}>{text}</span>
);

export default function Color() {
  return (
    <>
      <PageHead k="Foundations / Color" title="색" desc="OPK 색은 잉크(#111)와 초록(#6eb92b) 두 가지가 중심이에요. 나머지는 회색 단계로 위계를 만들고, 빨강은 오류에만 써요." />

      <H2 id="principle">원칙</H2>
      <ul className="ds-ul">
        <li>
          <b>잉크가 주인공</b>: 제목, 진한 선, 검정 버튼은 잉크 #111.
        </li>
        <li>
          <b>초록은 작게</b>: 점, 체크, 지금 위치 표시, 강조 칸에만. 넓은 면에 깔지 않아요.
        </li>
        <li>
          <b>초록 위 글자는 검정</b>: 흰 글씨는 2.4:1로 읽기 어려워요. 검정은 7.8:1.
        </li>
        <li>
          <b>흰 바탕 위 초록 글자는 green-900</b>: 대표색 #6eb92b 글자는 2.4:1이라 글자에는 쓰지 않아요.
        </li>
      </ul>

      <H2 id="palette">팔레트</H2>
      <P>1단 원색이에요. 아래 숫자는 흰 바탕과의 대비예요. 화면에서는 2단 역할색으로 써요.</P>
      <H3 id="palette-green">초록</H3>
      <Palette prefix="--opk-color-palette-green" main="green-600" />
      <H3 id="palette-gray">회색</H3>
      <P>SEED 회색 단계를 따르고, 작은 글자를 위한 gray-650 과 진한 잉크 gray-1000(#111)을 OPK가 더했어요.</P>
      <Palette prefix="--opk-color-palette-gray" main="gray-1000" />
      <H3 id="palette-red">빨강</H3>
      <Palette prefix="--opk-color-palette-red" />

      <H2 id="roles">역할색</H2>
      <P>2단 의미 토큰이에요. 색을 쓸 때는 이 이름을 써요.</P>
      <H3 id="fg">글자 fg</H3>
      <ColorTable tokens={tokensBy("--opk-color-fg")} />
      <H3 id="bg">바탕 bg</H3>
      <ColorTable tokens={tokensBy("--opk-color-bg")} showContrast={false} />
      <H3 id="stroke">선 stroke</H3>
      <ColorTable tokens={tokensBy("--opk-color-stroke")} />
      <Callout title="선의 두 가지">
        구분선은 연한 <code>stroke-neutral-weak</code>(1.35:1, 장식), 입력칸과 체크박스처럼 「여기를 누르세요」를 알려야 하는 경계는 <code>stroke-field</code>(3.42:1, UI 기준 3:1 이상)를 써요.
      </Callout>

      <H2 id="pairs">글자와 바탕 조합</H2>
      <Table
        head={["조합", "보기", "대비", "판단"]}
        rows={[
          ["잉크 / 흰 바탕", pair("#111", "#fff", "상담 신청"), `${contrast("#111111")}:1`, "제목, 본문"],
          ["검정 / 초록", pair("#111", "#6eb92b", "상담 신청"), `${contrast("#111111", "#6eb92b")}:1`, "초록 버튼 글자"],
          ["흰 / 초록", pair("#fff", "#6eb92b", "상담 신청"), `${contrast("#ffffff", "#6eb92b")}:1`, "쓰지 않음"],
          ["초록 900 / 흰 바탕", pair("#437d17", "#fff", "90만원대부터"), `${contrast("#437d17")}:1`, "초록 글자"],
          ["흰 / 잉크", pair("#fff", "#111", "상담 신청"), `${contrast("#ffffff", "#111111")}:1`, "검정 버튼"],
          ["흰 70% / 잉크", pair("rgba(255,255,255,.7)", "#111", "보조 글"), "9.5:1", "검정 구간 보조 글"],
        ]}
      />

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "초록 바탕에는 검정 글자", text: "초록 버튼, 초록 칸 위 글자는 color-fg-on-brand(#111)예요.", demo: pair("#111", "#6eb92b", "상담 신청 →") },
          { ok: false, title: "초록 바탕에 흰 글자", text: "2.4:1이라 밝은 곳이나 작은 화면에서 안 읽혀요.", demo: pair("#fff", "#6eb92b", "상담 신청 →") },
          { ok: true, title: "초록은 점과 선으로 작게", text: "지금 메뉴 표시, 체크, 진행 막대처럼 작은 면에 써요.", demo: <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, color: "#111" }}><i style={{ width: 8, height: 8, background: "#6eb92b", display: "inline-block" }} />엔터프라이즈</span> },
          { ok: false, title: "넓은 면을 초록으로", text: "구간 바탕 전체를 초록으로 깔면 화면이 시끄러워지고 강조가 사라져요.", demo: <span style={{ display: "block", width: 200, height: 64, background: "#6eb92b" }} /> },
        ]}
      />
    </>
  );
}
