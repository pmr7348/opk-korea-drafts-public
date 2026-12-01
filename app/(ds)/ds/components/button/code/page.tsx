import { Code, Table } from "@/components/ds/blocks";
import DsFrame from "@/components/ds/DsFrame";
import { DetailHead, H2, H3, P, PropsTable } from "@/components/ds/detail";

export const metadata = { title: "버튼 코드" };

export default function ButtonCode() {
  return (
    <>
      <DetailHead
        k="Components / Button / Code"
        title="버튼"
        desc="React 부품 Btn 과 CSS 클래스 btn2 로 써요. Next.js Link 로 그려지고, 바깥 링크는 a 로 새 창을 열어요."
        where="components/r/Btn.tsx"
        base="/ds/components/button"
        tab="code"
      />

      <H2 id="import">가져오기</H2>
      <Code lang="tsx">{`import Btn from "@/components/r/Btn";`}</Code>

      <H2 id="examples">예시</H2>
      <H3 id="ex-line">기본 (line)</H3>
      <Code lang="tsx">{`<Btn href="/showroom/consult">상담 신청</Btn>`}</Code>
      <H3 id="ex-fill">주요 행동 (fill)</H3>
      <Code lang="tsx">{`<Btn href="/showroom/consult" look="fill">상담 신청</Btn>`}</Code>
      <H3 id="ex-light">어두운 바탕 (light)</H3>
      <Code lang="tsx">{`<Btn href="/doors" look="light">문 방식 보기</Btn>`}</Code>
      <H3 id="ex-external">바깥 링크</H3>
      <Code lang="tsx">{`<Btn href={showroom.map} external>지도 보기</Btn>   // ↗, 새 창`}</Code>
      <H3 id="ex-button">button 요소로 (같은 화면 동작)</H3>
      <P>Btn 은 링크만 그려요. 패널 열기, 폼 제출처럼 이동하지 않는 동작은 같은 클래스로 button 을 직접 써요.</P>
      <Code lang="tsx">{`<button type="button" className="btn2 btn2-fill" onClick={open}>
  <span className="btn2-t">구성 바꿔 보기</span>
  <span className="btn2-a" aria-hidden="true">
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2 8h12M9 3l5 5-5 5" /></svg>
  </span>
</button>`}</Code>
      <DsFrame demo="button-looks" label="위 예시가 그리는 모양" />

      <H2 id="props">Props</H2>
      <PropsTable
        name="Btn"
        desc={{
          href: "갈 주소. 안쪽은 Next Link, external 이면 a",
          children: "글 칸에 들어갈 말 — 할 일을 짧게",
          look: "모양. line(흰 바탕) / fill(주요 행동) / light(어두운 바탕)",
          external: "바깥 링크 — 화살표 ↗, 새 창(rel=noreferrer)",
          className: "덧붙일 클래스(배치용). 모양을 덮어쓰는 데는 쓰지 않아요",
        }}
      />

      <H2 id="css">CSS</H2>
      <Table
        head={["클래스", "역할"]}
        rows={[
          [<code key="a">.btn2</code>, "틀 — 1px 선, 높이 48px, 채움 면(::before)"],
          [<code key="b">.btn2-line / .btn2-fill / .btn2-light</code>, "모양"],
          [<code key="c">.btn2-t</code>, "글 칸"],
          [<code key="d">.btn2-a</code>, "화살표 칸(46px, 왼쪽 나눔 선)"],
        ]}
      />
      <P>
        정의는 <code>app/(site)/r-base.css</code> → <code>g.css</code> → <code>qa-1123.css</code> 순서로 겹쳐 있어요. 최종 값은 디자인 탭의 스펙 표(실제 계산값)를 보세요.
      </P>
    </>
  );
}
