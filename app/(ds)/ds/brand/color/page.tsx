import { DoDont, H2, P, PageHead, Table, Tk } from "@/components/ds/blocks";
import Link from "next/link";

export const metadata = { title: "브랜드 색" };

export default function BrandColor() {
  return (
    <>
      <PageHead k="Brand / Color" title="브랜드 색" desc="OPK는 흰 바탕 위 잉크와 작은 초록 점으로 기억돼요. 색을 많이 쓰지 않는 것이 OPK다움이에요." />

      <H2 id="core">두 가지 색</H2>
      <div className="ds-brand-colors">
        <div style={{ background: "#111", color: "#fff" }}>
          <small>Ink</small>
          <b>잉크</b>
          <code>#111111</code>
          <p>제목, 진한 선, 검정 버튼, 검정 구간. SEED 기본 검정(#1a1c20)보다 진하게 정했어요.</p>
        </div>
        <div style={{ background: "#6eb92b", color: "#111" }}>
          <small>OPK Green</small>
          <b>초록</b>
          <code>#6eb92b</code>
          <p>로고의 초록 반원과 같은 색이에요. 상담 신청 칸, 지금 위치 점, 체크, 진행 표시처럼 작게 써요.</p>
        </div>
      </div>

      <H2 id="ratio">비율</H2>
      <P>한 화면에서 흰 바탕이 가장 넓고, 잉크가 글과 선을 맡고, 초록은 아주 작게 들어가요. 아래 비율은 한 화면을 볼 때의 기준이에요(면적 기준 가늠 값).</P>
      <div className="ds-ratio-bar" aria-label="흰 바탕 70%, 회색 15%, 잉크 12%, 초록 3%">
        <span style={{ flex: 70, background: "#fff" }}>흰 바탕 70%</span>
        <span style={{ flex: 15, background: "#f3f4f5" }}>회색 칸 15%</span>
        <span style={{ flex: 12, background: "#111", color: "#fff" }}>잉크 12%</span>
        <span style={{ flex: 3, background: "#6eb92b" }} title="초록 3%" />
      </div>

      <H2 id="where">어디에 초록을 쓰나</H2>
      <Table
        head={["자리", "모양", "토큰"]}
        rows={[
          ["헤더 「상담 신청」 칸", "초록 면 + 검정 글", <Tk key="a" name="--opk-color-bg-brand-solid" />],
          ["지금 메뉴, 지금 탭", "작은 초록 네모 점, 3px 밑줄", <Tk key="b" name="--opk-color-bg-brand-solid" />],
          ["체크박스, 진행 막대", "초록 면 + 검정 체크", <Tk key="c" name="--opk-color-bg-brand-solid" />],
          ["흰 바탕 위 초록 글자", "링크 「○○ 보기 →」, 가격 강조", <Tk key="d" name="--opk-color-fg-brand" />],
          ["고른 카드, 강조 칸 바탕", "아주 연한 초록", <Tk key="e" name="--opk-color-bg-brand-weak" />],
          ["아이콘 강조 한 획", "선", <Tk key="f" name="--opk-color-stroke-brand" />],
        ]}
      />
      <P>
        토큰 값과 대비는 <Link href="/ds/foundations/color">파운데이션 / 색</Link>에서 볼 수 있어요.
      </P>

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "초록은 한 화면에 한두 곳", text: "가장 중요한 행동(상담 신청)이나 지금 위치를 알리는 데만 써요." },
          { ok: false, title: "여러 색 섞기", text: "파랑, 주황 같은 다른 강조색을 더하지 않아요. 오류의 빨강만 예외예요." },
          { ok: true, title: "사진이 색을 맡게", text: "문과 공간 사진의 따뜻한 나무색, 유리색이 화면의 색이 되도록 UI 색은 아껴요." },
          { ok: false, title: "초록 그라데이션", text: "초록을 그라데이션이나 투명도로 흐리게 쓰지 않아요. 단색으로만 써요." },
        ]}
      />
    </>
  );
}
