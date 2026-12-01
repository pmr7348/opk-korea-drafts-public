import { Callout, Code, DoDont, H2, H3, P, PageHead, Table } from "@/components/ds/blocks";

export const metadata = { title: "시작하기" };

export default function GetStarted() {
  return (
    <>
      <PageHead k="Overview / Get started" title="시작하기" desc="디자이너와 개발자가 OPK 화면을 만들기 전에 알아 둘 것이에요. 파일이 어디 있는지, 무엇을 지켜야 하는지, 새 부품이 필요할 때 어떻게 하는지 정리했어요." />

      <H2 id="designer">디자이너</H2>
      <ol className="ds-ul">
        <li>
          <b>파운데이션</b>에서 색과 글자, 간격 토큰 이름을 먼저 익혀요. 시안에도 토큰 이름을 그대로 적어요(예: <code>color-fg-neutral-subtle</code>).
        </li>
        <li>
          화면은 <b>4칸 격자</b> 위에 그려요. 바깥 여백은 화면 폭의 10%, 칸 안쪽은 14~22px이에요.
        </li>
        <li>
          버튼, 칩, 입력칸은 <b>컴포넌트</b>에 있는 것을 써요. 없는 모양이 필요하면 아래 「새 부품이 필요할 때」를 따라요.
        </li>
        <li>
          문구는 <b>B2C는 해요체, B2B(엔터프라이즈)는 하십시오체</b>예요. 항목을 나눌 때는 가운뎃점 대신 빗금( / )을 써요.
        </li>
      </ol>

      <H2 id="developer">개발자</H2>
      <H3 id="files">파일 구조</H3>
      <Code lang="text">{`app/layout.tsx
 ├ @seed-design/css/base.css        SEED 토큰 원본(엔진)
 ├ app/opk-tokens.css               OPK 토큰 --opk-* (1단 원색 / 2단 의미 / 3단 역할) + SEED 연결
 ├ @seed-design/css/recipes/*.css   쓰는 SEED 부품 CSS만
 └ app/opk-components.css           SEED 부품 위 OPK 모양(직각, 1px 선, 잉크, 초록)
seed-design/ui/*.tsx                SEED CLI로 받은 부품 코드
components/{g,c,site}/              OPK 부품(두 칸 버튼, 카드, 3D 열림 카드 …)
docs/design-system/                 규칙 원문, 커스텀 기록(custom-registry.md), 부품 지도
app/(ds)/, components/ds/          이 문서 사이트`}</Code>
      <H3 id="rules">지킬 것</H3>
      <DoDont
        items={[
          { ok: true, title: "토큰으로 쓴다", text: "color: var(--opk-color-fg-neutral-subtle); 처럼 --opk-* 만 써요." },
          { ok: false, title: "값을 직접 쓰지 않는다", text: "#555d6d, 14px 같은 값은 토큰과 어긋나기 쉬워요. 새 값이 필요하면 토큰을 먼저 만들어요." },
          { ok: true, title: "SEED 부품부터 찾는다", text: "입력칸, 체크박스, 칩 탭처럼 SEED에 있는 부품은 동작과 접근성을 그대로 빌려요." },
          { ok: false, title: "--seed-* 를 화면에서 쓰지 않는다", text: "--seed-* 는 opk-tokens.css 의 「SEED 연결」에서만 써요." },
        ]}
      />
      <Code lang="css">{`/* 좋음 */
.card-desc { font-size: var(--opk-text-sub); color: var(--opk-color-fg-neutral-subtle); }
.card { border: 1px solid var(--opk-color-stroke-neutral-weak); border-radius: var(--opk-radius); }`}</Code>

      <H3 id="commands">명령</H3>
      <Table
        head={["하는 일", "명령"]}
        rows={[
          ["토큰을 고친 뒤 문서 값 다시 만들기", <code key="a">node scripts/ds/tokens.mjs</code>],
          ["문서 페이지나 토큰을 고친 뒤 검색 목록 다시 만들기", <code key="s">node scripts/ds/search.mjs</code>],
          ["사이트 CSS를 고친 뒤 부품 스펙 표 다시 만들기(개발 서버 켠 채)", <code key="p">node scripts/ds/spec.mjs</code>],
          ["부품 props를 고친 뒤 props 표 다시 만들기", <code key="q">node scripts/ds/props.mjs</code>],
          ["화면 문구 검사(말투, 가운뎃점, AI스러운 문구)", <code key="b">node scripts/copy-lint/copy-lint.mjs</code>],
          ["카드용 작은 사진 다시 만들기", <code key="c">node _assets/scripts/make_thumbs.js</code>],
        ]}
      />

      <H2 id="new-component">새 부품이 필요할 때</H2>
      <div className="ds-flow">
        <div>
          <small>1</small>
          <b>SEED에서 찾기</b>
          <p>SEED 문서에 같은 역할의 부품이 있는지 봐요. 있으면 CLI로 받아 OPK 모양만 입혀요.</p>
        </div>
        <div>
          <small>2</small>
          <b>안 맞으면 토큰으로</b>
          <p>OPK 결(직각, 1px 선, 4칸 격자)과 맞지 않으면 --opk-* 토큰으로 직접 만들어요.</p>
        </div>
        <div>
          <small>3</small>
          <b>기록하기</b>
          <p>
            SEED와 다르게 정한 것은 <code>docs/design-system/custom-registry.md</code> 에 한 줄로 남겨요.
          </p>
        </div>
      </div>
      <Callout title="문서에도 올려요">새 부품을 만들면 이 문서의 컴포넌트에 구조, 변형, 상태, 쓰는 법을 함께 올려요.</Callout>

      <P>
        <b>참고</b>: SEED 디자인 시스템 seed-design.io, 원티드 Montage montage.wanted.co.kr 의 문서 구성을 기준으로 삼았어요.
      </P>
    </>
  );
}
