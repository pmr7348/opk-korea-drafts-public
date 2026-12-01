import { H2, LinkCards, P, Table } from "@/components/ds/blocks";
import { TOKENS } from "@/content/ds/tokens";
import { DS_SECTIONS } from "@/content/ds/nav";
import { DoorStrip, HeroDoor } from "@/components/ds/brand";

export const metadata = { title: "소개" };

const comps = DS_SECTIONS.find((s) => s.key === "components")!.pages.length - 1;

export default function DsHome() {
  return (
    <>
      <section className="ds-hero">
        <div className="ds-hero-grid" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <p className="ds-k">OPK Design System</p>
        <h1>
          Doors that
          <br />
          move quietly<span className="ds-hero-dot" aria-hidden="true" />
        </h1>
        <p>OPK 웹사이트를 만드는 규칙과 재료예요. 브랜드, 디자인 토큰, 컴포넌트를 한곳에 모아 디자이너와 개발자가 같은 이름으로 이야기하게 해요.</p>
        <HeroDoor />
      </section>

      <H2 id="about">이 시스템은</H2>
      <P>
        <b>이름은 OPK, 엔진은 SEED</b>예요. 당근 SEED 디자인 시스템(v3.4)의 구조와 이름 규칙, 부품 동작(접근성 포함)을 빌려 오고, 색과 모양, 말투는 OPK 것으로 바꿔 씁니다. 화면 코드는 <code>--opk-*</code> 토큰과 OPK 부품만 쓰고, SEED 부품이 읽는 <code>--seed-*</code> 값은 모두 OPK 토큰에서 옵니다.
      </P>
      <Table
        head={["", "OPK", "SEED 에서 빌린 것"]}
        rows={[
          ["색", "초록 #6eb92b 와 잉크 #111", "fg / bg / stroke 역할 이름"],
          ["모양", "직각, 1px 선, 4칸 격자", "부품 구조와 상태(눌림, 사용 안 함)"],
          ["글자", "Satoshi + Pretendard", "t1 ~ t14 크기 단계"],
          ["간격", "4px 단위, 누르는 곳 44px", "x1 ~ x16 이름"],
          ["부품", "두 칸 버튼, 3D 열림 카드, 아침 / 저녁", "입력칸, 체크박스, 칩 탭, 아코디언 등 19종"],
        ]}
      />

      <H2 id="principles">원칙</H2>
      <div className="ds-flow">
        <div>
          <small>01 Quiet</small>
          <b>조용하게</b>
          <p>문이 끝에서 천천히 멈추듯 화면도 조용해야 해요. 한 화면에 강조는 하나, 선은 1px, 색은 잉크와 초록 두 가지로 충분해요.</p>
        </div>
        <div>
          <small>02 Exact</small>
          <b>정확하게</b>
          <p>값은 토큰으로만 써요. 글자 대비는 4.5:1, 선과 칸은 3:1 이상, 누르는 곳은 44px 이상이에요.</p>
        </div>
        <div>
          <small>03 Real</small>
          <b>실물처럼</b>
          <p>문은 실제로 움직이는 모습으로 보여 줘요. 3D 열림, 아침과 저녁 사진으로 보여 주고, AI로 만든 사진은 꼭 「AI 연출 이미지」라고 밝혀요.</p>
        </div>
      </div>

      <H2 id="doors">OPK 의 문</H2>
      <P>이 시스템이 받쳐 주는 주인공은 사진 속 문이에요. 화면 요소가 물러서 있는 이유예요. 사진을 누르면 그 방식의 사이트 페이지로 가요.</P>
      <DoorStrip />

      <H2 id="contents">구성</H2>
      <LinkCards
        items={[
          { href: "/ds/brand", k: "02 Brand", title: "브랜드", desc: "로고, 대표색, 서체, 그래픽 규칙, 사진과 3D 연출, 말투", soon: false },
          { href: "/ds/foundations", k: "03 Foundations", title: "파운데이션", desc: `디자인 토큰 ${TOKENS.length}개와 색, 글자, 간격, 격자, 모서리와 선, 아이콘, 움직임, 접근성` },
          { href: "/ds/components", k: "04 Components", title: "컴포넌트", desc: `사이트에서 쓰는 부품 ${comps}가지 — 구조, 변형, 상태, 쓰는 법, 토큰` },
          { href: "/ds/overview/get-started", k: "Start", title: "시작하기", desc: "디자이너와 개발자가 처음 볼 것, 파일 구조, 지켜야 할 규칙" },
        ]}
      />

      <H2 id="how-to-read">문서 읽는 법</H2>
      <ul className="ds-ul">
        <li>
          토큰 이름(<code>color-fg-brand</code> 같은 회색 칸)을 누르면 <code>var(--opk-color-fg-brand)</code> 가 복사돼요.
        </li>
        <li>문서의 값은 사이트가 쓰는 토큰 파일에서 바로 읽어요. 토큰을 고치면 문서도 같이 바뀌어요.</li>
        <li>미리보기는 그림이 아니라 사이트에서 쓰는 실제 부품이에요.</li>
        <li>「준비 중」 페이지는 다음 단계에서 채워요. 진행은 업데이트에서 볼 수 있어요.</li>
      </ul>
    </>
  );
}
