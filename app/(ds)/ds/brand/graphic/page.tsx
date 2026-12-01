import Link from "next/link";
import { DoDont, H2, P, PageHead, Preview, Table } from "@/components/ds/blocks";

export const metadata = { title: "그래픽 규칙" };

const Btn2 = ({ text, look = "line" }: { text: string; look?: "line" | "solid" | "light" }) => {
  const c = look === "solid" ? { background: "#111", color: "#fff", line: "rgba(255,255,255,.3)", bd: "#111" } : look === "light" ? { background: "transparent", color: "#fff", line: "rgba(255,255,255,.6)", bd: "#fff" } : { background: "#fff", color: "#111", line: "#111", bd: "#111" };
  return (
    <span style={{ display: "inline-grid", gridTemplateColumns: "auto 46px", height: 46, border: `1px solid ${c.bd}`, background: c.background, color: c.color, fontSize: 14, fontWeight: 600 }}>
      <span style={{ display: "grid", placeItems: "center", padding: "0 22px" }}>{text}</span>
      <span style={{ display: "grid", placeItems: "center", borderLeft: `1px solid ${c.line}` }} aria-hidden="true">
        →
      </span>
    </span>
  );
};

export default function Graphic() {
  return (
    <>
      <PageHead k="Brand / Graphic" title="그래픽 규칙" desc="OPK 화면을 알아보게 하는 다섯 가지 모양이에요. 4칸 격자선, 직각, 1px 선, 초록 점, 두 칸 버튼." />

      <H2 id="grid-lines">1. 4칸 격자선</H2>
      <P>화면 양옆 10%를 비우고 가운데 4칸을 세로 1px 선으로 나눠요. 이 선은 화면에 고정되어 헤더, 본문, 사진, 푸터를 모두 지나가요. 사진 위에서도 보이도록 화면과 섞이는 방식(difference)으로 그려요. 세기는 흰 7%(<code>--g-line</code>) 하나 — 흰 바탕에서 약 #EDEDED 로, 정보를 나누는 구분선보다 연해서 글 위를 지나가도 읽기를 방해하지 않아요(11-25, 예전 12%).</P>
      <Preview tone="plain" label="격자선이 헤더, 사진, 글을 함께 지나감">
        <div className="ds-gl-demo">
          <i />
          <i />
          <i />
          <i />
          <b>Doors that move quietly</b>
          <span />
        </div>
      </Preview>

      <H2 id="square">2. 직각과 1px 선</H2>
      <P>
        버튼, 카드, 칩, 입력칸은 모두 직각이에요. 칸과 칸은 그림자 대신 1px 선으로 나눠요. 자세한 값은 <Link href="/ds/foundations/shape">파운데이션 / 모서리와 선</Link>에 있어요.
      </P>

      <H2 id="dot">3. 초록 점</H2>
      <P>로고의 초록이 화면 곳곳에서 작은 네모 점이 되어 「지금 여기」를 알려요. 6 ~ 10px 초록 네모로 그려요.</P>
      <Preview>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, color: "#111" }}>
          <i style={{ width: 6, height: 6, background: "#6eb92b", display: "inline-block" }} />
          엔터프라이즈
        </span>
        <span style={{ fontFamily: "Satoshi", fontSize: 40, color: "#111", letterSpacing: "-0.04em" }}>
          move quietly<i style={{ display: "inline-block", width: 9, height: 9, marginLeft: 4, background: "#6eb92b", verticalAlign: ".7em" }} />
        </span>
      </Preview>

      <H2 id="button">4. 두 칸 버튼 [글 | →]</H2>
      <P>OPK 버튼은 글 칸과 화살표 칸이 1px 선으로 나뉜 두 칸이에요. 사이트 전체 50여 곳이 같은 모양을 써요. 구조와 상태는 <Link href="/ds/components/button">컴포넌트 / 버튼</Link>에서 다뤄요.</P>
      <Preview>
        <Btn2 text="상담 신청" />
        <Btn2 text="문 방식 보기" look="solid" />
      </Preview>
      <Preview tone="dark">
        <Btn2 text="문 방식 보기" look="light" />
      </Preview>

      <H2 id="big-word">5. 큰 영문 단어</H2>
      <P>페이지의 얼굴이 되는 곳에 Satoshi 400으로 아주 크게(화면 폭의 6 ~ 7%) 한 단어나 한 문장을 둬요.</P>
      <Table
        head={["어디", "단어"]}
        rows={[
          ["홈 첫 화면", "Doors that / move quietly (둘째 줄은 2칸에서 시작)"],
          ["홈 쇼룸", "Showroom"],
          ["홈 상담 과정", "Consult ↗"],
          ["서브 페이지 사진 띠", "방식 영문 이름(Pocket Door …)"],
        ]}
      />

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "격자선에 맞춰 놓기", text: "제목, 사진, 카드의 시작선이 격자선과 칸 안쪽 여백에 맞아야 격자가 살아요." },
          { ok: false, title: "둥근 카드와 그림자", text: "둥근 모서리와 그림자 카드는 격자선과 어긋나 보여요." },
          { ok: true, title: "같은 버튼 모양", text: "같은 행동(파트너 문의)은 어느 페이지에서나 같은 두 칸 버튼이에요." },
          { ok: false, title: "버튼 모양 섞기", text: "알약 버튼, 글만 있는 버튼, 두 칸 버튼이 한 페이지에 섞이면 무엇을 눌러야 할지 흐려져요." },
        ]}
      />
    </>
  );
}
