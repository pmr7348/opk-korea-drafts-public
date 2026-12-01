import { Code, Table } from "@/components/ds/blocks";
import DsFrame from "@/components/ds/DsFrame";
import { DetailHead, H2, H3, P, PropsTable } from "@/components/ds/detail";

export const metadata = { title: "자주 묻는 질문 코드" };

export default function AccordionCode() {
  return (
    <>
      <DetailHead
        k="Components / Accordion / Code"
        title="자주 묻는 질문"
        desc="질문 목록은 MethodFaq(details / summary), 정보 줄은 SubBox(SEED Accordion)로 써요."
        seed="details / summary, Accordion"
        where="components/c/MethodGuide.tsx, components/site/sub.tsx"
        base="/ds/components/accordion"
        tab="code"
      />

      <H2 id="import">가져오기</H2>
      <Code lang="tsx">{`import { MethodFaq } from "@/components/c/MethodGuide";   // 질문 목록 (details / summary)
import { SubBox } from "@/components/site/sub";            // 정보 줄 (SEED Accordion)`}</Code>

      <H2 id="examples">예시</H2>
      <H3 id="faq">질문 목록 MethodFaq</H3>
      <Code lang="tsx">{`import { methodGuide } from "@/content/methodGuide";

<MethodFaq g={methodGuide["pocket"]} />   // g.faq: { q, a }[]`}</Code>
      <P>그려지는 마크업이에요. 질문 줄 전체가 summary 라 누르는 곳이 넓어요.</P>
      <Code lang="html">{`<section class="px-sec mg-faq">
  <!-- 구간 머리 -->
  <div>
    <details>
      <summary>레일 청소는 어떻게 하나요? <i class="px-plus" aria-hidden="true"></i></summary>
      <p>낮은 바닥 레일은 청소기 솔로 한 번 훑으면 돼요.</p>
    </details>
  </div>
</section>`}</Code>
      <H3 id="subbox">정보 줄 SubBox</H3>
      <Code lang="tsx">{`<SubBox title="포켓도어 사양" rows={specs.map(([k, v]) => ({ k, v }))} />   // 처음부터 열림
<SubBox title="설치 전에">...자유 내용...</SubBox>                         // 닫힌 채 시작`}</Code>
      <DsFrame demo="accordion" label="위 두 부품이 그리는 모양" />

      <H2 id="props">Props</H2>
      <P>OPK 화면에서 실제로 쓰는 props예요.</P>
      <PropsTable name="MethodFaq" desc={{ g: "방식 안내 데이터(content/methodGuide.ts). g.faq 의 질문과 답을 그려요" }} />
      <PropsTable
        name="SubBox"
        desc={{
          title: "줄 제목(h3)",
          rows: "이름 | 값 표. 있으면 처음부터 열린 채로 시작",
          children: "표 대신 자유 내용(열면 보임)",
        }}
      />

      <H2 id="css">CSS</H2>
      <Table
        head={["클래스", "역할"]}
        rows={[
          [<code key="a">.mg-faq</code>, "질문 목록 — method-1123.css, ent-port-1123.css 가 덮음"],
          [<code key="b">.px-plus</code>, "질문 줄 오른쪽 + / − 표시"],
          [<code key="c">.sg-box</code>, "정보 줄 — sub-g.css, opk-components.css"],
        ]}
      />
    </>
  );
}
