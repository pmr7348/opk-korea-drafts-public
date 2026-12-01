import { Callout, Code, DoDont, H2, H3, P, PageHead, Table } from "@/components/ds/blocks";
import { TOKENS, TOKENS_DATE, TOKENS_SOURCE, tokensBy } from "@/content/ds/tokens";

export const metadata = { title: "디자인 토큰" };

const count = (p: string) => tokensBy(p).length;

export default function Tokens() {
  return (
    <>
      <PageHead k="Foundations / Design token" title="디자인 토큰" desc="색, 글자 크기, 간격 같은 디자인 결정에 이름을 붙인 값이에요. 이름으로 쓰면 값이 바뀌어도 화면 전체가 함께 바뀌어요." />

      <H2 id="layers">세 단계</H2>
      <P>토큰은 세 단계로 쌓여요. 화면 코드는 2단과 3단을 쓰고, 1단 원색은 2단과 3단을 만들 때만 써요.</P>
      <div className="ds-flow">
        <div>
          <small>1단 원색 Primitive</small>
          <b>무슨 값인가</b>
          <p>
            <code>color-palette-green-600</code> <code>font-size-t4</code> <code>dimension-x4</code>
          </p>
          <p>색 단계, 글자 크기 단계, 4px 간격 단계. 뜻은 없고 값만 있어요.</p>
        </div>
        <div>
          <small>2단 의미 Semantic</small>
          <b>어떤 역할인가</b>
          <p>
            <code>color-fg-brand</code> <code>color-bg-layer</code> <code>color-stroke-field</code>
          </p>
          <p>글자(fg), 바탕(bg), 선(stroke)으로 나눠 역할을 붙여요. 색을 쓸 때는 이 단계를 써요.</p>
        </div>
        <div>
          <small>3단 역할 Role</small>
          <b>어디에 쓰는가</b>
          <p>
            <code>text-section-title</code> <code>space-head-content</code> <code>size-tap</code>
          </p>
          <p>화면의 자리마다 정한 글자 크기, 간격, 크기예요.</p>
        </div>
      </div>
      <Code lang="css">{`/* 1단 → 2단 → 화면 */
--opk-color-palette-green-900: #437d17;
--opk-color-fg-brand: var(--opk-color-palette-green-900); /* 흰 바탕 위 초록 글자 5.0:1 */
.price-note { color: var(--opk-color-fg-brand); }`}</Code>

      <H2 id="naming">이름 규칙</H2>
      <P>SEED의 이름 규칙을 따르고, 앞에 <code>--opk-</code> 를 붙여요.</P>
      <Table
        head={["모양", "예", "뜻"]}
        rows={[
          [<code key="a">color-palette-{"{색}-{단계}"}</code>, <code key="a2">color-palette-gray-650</code>, "색 이름과 100 ~ 1000 단계(숫자가 클수록 진함)"],
          [<code key="b">color-{"{fg|bg|stroke}-{성격}-{세기}"}</code>, <code key="b2">color-fg-neutral-subtle</code>, "글자 / 바탕 / 선, neutral / brand / critical, 세기(strong → faint)"],
          [<code key="c">font-size-t{"{1~14}"}</code>, <code key="c2">font-size-t5</code>, "11px(t1)부터 48px(t14)까지 14단계"],
          [<code key="d">dimension-x{"{n}"}</code>, <code key="d2">dimension-x4</code>, "4px × n (x4 = 16px, x0_5 = 2px)"],
          [<code key="e">{"text- / space- / size-"}</code>, <code key="e2">text-card-title</code>, "화면 자리 이름"],
        ]}
      />

      <H2 id="inventory">토큰 수</H2>
      <Table
        head={["묶음", "앞부분", "개수"]}
        rows={[
          ["색 원색", <code key="1">color-palette-</code>, count("--opk-color-palette")],
          ["색 의미", <code key="2">color-fg- / bg- / stroke-</code>, count("--opk-color-fg") + count("--opk-color-bg") + count("--opk-color-stroke")],
          ["글자 크기 / 굵기", <code key="3">font-size- / font-weight-</code>, count("--opk-font-")],
          ["간격", <code key="4">dimension-</code>, count("--opk-dimension")],
          ["모서리", <code key="5">radius</code>, count("--opk-radius")],
          ["역할(글자 / 간격 / 크기)", <code key="6">text- / space- / size-</code>, count("--opk-text") + count("--opk-space") + count("--opk-size")],
          [<b key="t">합계</b>, "", <b key="n">{TOKENS.length}</b>],
        ]}
      />
      <P>
        출처 <code>{TOKENS_SOURCE}</code> / 문서 값 생성 {TOKENS_DATE}
      </P>

      <H2 id="seed">SEED 연결</H2>
      <P>
        SEED 부품(입력칸, 체크박스, 칩 탭 …)은 <code>--seed-*</code> 변수를 읽어요. <code>opk-tokens.css</code> 맨 아래 「SEED 연결」에서 이 변수들을 OPK 토큰으로 바꿔 끼워서, SEED 부품도 OPK 색과 직각 모양으로 그려져요.
      </P>
      <Code lang="css">{`:root[data-seed-color-mode="light-only"] {
  --seed-color-bg-brand-solid: var(--opk-color-bg-brand-solid);   /* 당근 주황 → OPK 초록 */
  --seed-color-fg-on-brand-solid: var(--opk-color-fg-on-brand);   /* 초록 위 글자 = 검정 */
  --seed-radius-r2: var(--opk-radius-none);                       /* 둥근 모서리 → 직각 */
}`}</Code>
      <Callout title="SEED와 다르게 정한 것">초록 대표색, 초록 위 검정 글자, 직각 모서리 등은 docs/design-system/custom-registry.md 에 이유와 함께 기록해요.</Callout>

      <H2 id="usage">쓰는 법</H2>
      <DoDont
        items={[
          { ok: true, title: "역할에 맞는 토큰을 고른다", text: "설명 글에는 color-fg-neutral-subtle, 입력칸 테두리에는 color-stroke-field 처럼 자리에 맞는 이름을 써요." },
          { ok: false, title: "원색을 화면에서 바로 쓰지 않는다", text: "color-palette-gray-800 을 직접 쓰면 나중에 역할색을 바꿀 때 따라 바뀌지 않아요." },
          { ok: true, title: "없으면 토큰부터 만든다", text: "새 값이 필요하면 opk-tokens.css 에 이름과 설명을 붙여 추가하고, 문서 값을 다시 만들어요." },
          { ok: false, title: "비슷한 값을 새로 만들지 않는다", text: "15px, 13.5px 처럼 단계 사이 값은 만들지 않아요. 가까운 단계를 써요." },
        ]}
      />
      <H3 id="regen">문서 값 다시 만들기</H3>
      <Code lang="bash">{`node scripts/ds/tokens.mjs   # app/opk-tokens.css → content/ds/tokens.json`}</Code>
    </>
  );
}
