import type { ReactNode } from "react";
import { CheckList } from "@/design-system/custom";
import { Cards, H2, Note, P, PageHead, Table } from "./blocks";

const Ul = ({ items }: { items: ReactNode[] }) => (
  <ul className="dsx-ul">
    {items.map((t, i) => (
      <li key={i}>{t}</li>
    ))}
  </ul>
);

/* ── 시작하기: 개요 ── */
export function Overview() {
  return (
    <>
      <PageHead en="Overview" title="OPK 디자인 시스템" desc="OPK 웹사이트의 화면을 한 가지 말투로 만들기 위한 토큰 / 부품 / 규칙이에요. 당근 SEED 디자인 시스템 v3.4 의 구조 위에 OPK 의 색과 모양을 얹었어요." />
      {/* 11-26 브랜드 표지 — 실제 문 부품(프레임 · 유리 · 손잡이 · 레일)으로 조립한 슬라이딩 도어가 열리며 뒤의 시스템이 보임. 움직임 줄이기면 열린 채로 */}
      <div className="dsx-cover">
        <div className="dsx-cover-txt">
          <p className="dsx-cover-en">One door, one voice</p>
          <b>문은 오래 쓰는 물건이라, 화면도 조용하고 단정하게.</b>
          <span>블랙 하나, 회색 글 하나, 초록 한 가지. 직각 카드와 둥근 버튼. 사진이 주인공이 되도록 화면 요소는 물러서 있어요.</span>
          <div className="dsx-stats">
            <div>
              <b>3단</b>
              <small>원색 → 의미 → 역할 토큰</small>
            </div>
            <div>
              <b>5</b>
              <small>SEED 부품</small>
            </div>
            <div>
              <b>20</b>
              <small>OPK 커스텀 부품</small>
            </div>
            <div>
              <b>0</b>
              <small>연동 뒤 바뀐 화면 색</small>
            </div>
          </div>
        </div>
        <div className="dsx-cover-door" aria-hidden="true">
          <i className="dsx-cover-track" />
          <div className="dsx-cover-inside">
            <span className="sw sw-ink" />
            <span className="sw-row">
              <i style={{ background: "#151715" }} />
              <i style={{ background: "#555555" }} />
              <i style={{ background: "#e1e1e1" }} />
              <i style={{ background: "#f5f5f5" }} />
              <i className="dot" />
            </span>
            <span className="aa">Aa 가</span>
            <span className="pill">
              상담 신청<b>→</b>
            </span>
          </div>
          <div className="dsx-cover-panel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rail" src="/media/ds/door-rail.webp" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/ds/door-glass.webp" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/ds/door-frame.webp" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/ds/door-handle.webp" alt="" />
          </div>
        </div>
      </div>

      <H2 id="system">시스템 이해하기</H2>
      <P>디자인 시스템은 세 층이에요. 값(토큰)을 먼저 정하고, 부품은 토큰만 써서 만들고, 규칙은 부품을 어느 자리에 쓰는지 정해요.</P>
      {/* 11-26 펼친 문 — 문 하나가 네 부품으로 조립되듯 디자인 시스템도 네 층 */}
      <figure className="dsx-parts">
        <div>
          <span className="dsx-parts__ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/ds/door-frame.webp" alt="" />
          </span>
          <small>프레임</small>
          <b>토큰</b>
          <p>모든 값의 뼈대. 색, 크기, 간격에 붙인 이름.</p>
        </div>
        <div>
          <span className="dsx-parts__ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/ds/door-glass.webp" alt="" />
          </span>
          <small>유리</small>
          <b>파운데이션</b>
          <p>눈에 보이는 면. 색, 글자, 사진 위 유리, 움직임.</p>
        </div>
        <div>
          <span className="dsx-parts__ph rail">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/ds/door-rail.webp" alt="" />
          </span>
          <small>레일</small>
          <b>규칙</b>
          <p>움직이는 길. 버튼은 자리로, 초록은 점과 선에만.</p>
        </div>
        <div>
          <span className="dsx-parts__ph handle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/ds/door-handle-only.webp" alt="" />
          </span>
          <small>손잡이</small>
          <b>부품</b>
          <p>사람 손이 닿는 곳. 버튼, 칩, 카드 25종.</p>
        </div>
        <figcaption>문 하나가 프레임, 유리, 레일, 손잡이로 조립되듯 OPK 화면도 토큰 → 파운데이션 → 규칙 → 부품 순서로 쌓여요.</figcaption>
      </figure>
      <Cards
        items={[
          { href: "/ds/foundations", k: "Foundations", t: "파운데이션", d: "색, 글자, 간격, 모서리, 사진 위 유리, 움직임. 모든 화면이 함께 쓰는 값이에요." },
          { href: "/ds/components", k: "Components", t: "컴포넌트", d: "SEED 부품 5종과 OPK 커스텀 부품 20종. 모든 부품이 같은 틀 — 언제 쓰나, 구조, 상태, 사이트 반영, 토큰." },
          { href: "/ds/get-started/principles", k: "Principles", t: "디자인 원칙", d: "사진이 먼저, 초록은 점과 선, 자리로 정하는 버튼. 헷갈릴 때 돌아오는 기준이에요." },
        ]}
      />

      <H2 id="doors">OPK 의 문</H2>
      <P>디자인 시스템이 받쳐 주는 주인공은 사진 속 문이에요. 화면 요소가 물러서 있는 이유예요.</P>
      <div className="dsx-doors">
        {[
          { img: "/media/doors/perfect-sliding-1.jpg", en: "Perfect sliding", t: "퍼펙트 슬라이딩", tag: "여러 짝이 겹쳐 열림" },
          { img: "/media/doors/hidden-hanger-1.jpg", en: "Hidden hanger", t: "히든 행거", tag: "바닥 레일 없음" },
          { img: "/media/doors/pocket-1.jpg", en: "Pocket", t: "포켓", tag: "벽 속으로" },
          { img: "/media/doors/pivot-1.jpg", en: "Pivot", t: "피벗", tag: "축으로 돌아 열림" },
        ].map((d) => (
          <figure key={d.t}>
            <span className="dsx-doors__ph">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.img} alt={`${d.t} 도어`} loading="lazy" />
              <em className="ods-badge ods-badge--photo">{d.tag}</em>
            </span>
            <figcaption>
              <small>{d.en}</small>
              <b>{d.t}</b>
            </figcaption>
          </figure>
        ))}
      </div>

      <H2 id="start">처음이라면</H2>
      <Cards
        items={[
          { href: "/ds/get-started/tokens", k: "Design token", t: "디자인 토큰", d: "색, 크기, 간격에 붙인 이름. 이름을 읽는 법과 고르는 순서." },
          { href: "/ds/get-started/checklist", k: "Checklist", t: "화면 점검표", d: "화면을 내보내기 전에 확인할 것." },
          { href: "/ds/updates/site-qa", k: "Site QA", t: "사이트 반영 현황", d: "지금 사이트가 디자인 시스템과 얼마나 맞는지." },
        ]}
      />

      <H2 id="read">이 문서 읽는 법</H2>
      <Table
        head={["표시", "뜻"]}
        rows={[
          [<em key="o" className="dsx-src dsx-src-opk">OPK</em>, "OPK 가 기획 의도에 맞춰 만든 부품. 모양과 규칙이 OPK 전용이에요."],
          [<em key="s" className="dsx-src dsx-src-seed">SEED</em>, "당근 SEED 부품을 그대로 쓰고 모양만 OPK 규칙으로 바꾼 부품."],
          ["이렇게 / 이렇게 말고", "초록 선 = 권장, 빨간 선 = 피할 것. 실제 사이트에서 나왔던 사례 위주예요."],
          ["빨간 번호", "부품 구조 그림의 부분 번호. 옆 목록과 짝이에요."],
          ["디자인 토큰 표", "상태 / 부분 / 속성 / 토큰 / 값. 시안의 숫자는 이 표의 값과 같아야 해요."],
        ]}
      />
    </>
  );
}

/* ── 시작하기: 디자인 토큰 ── */
export function Tokens() {
  return (
    <>
      <PageHead en="Design token" title="디자인 토큰" desc="색, 글자 크기, 간격 같은 값에 붙인 이름이에요. 시안과 화면이 같은 이름으로 말하면, 값이 바뀌어도 모든 화면이 함께 바뀌어요." />
      <H2 id="why">왜 이름으로 말하나요</H2>
      <Ul
        items={[
          "「#555 로 해 주세요」 대신 「설명 글 색」이라고 말하면, 어디에 쓰는 색인지까지 전해져요.",
          "나중에 설명 글 색을 바꿔도 이름은 그대로라 모든 화면이 한 번에 바뀌어요.",
          "비슷하지만 다른 값(#555, #565656, #5a5a5a)이 생기지 않아요.",
        ]}
      />

      <H2 id="tiers">세 단계</H2>
      <P>값 → 뜻 → 자리 순서로 이름이 붙어요. 화면을 만들 때는 아래 단계일수록 먼저 써요.</P>
      <div className="dsx-layers">
        <div>
          <b>원색 palette</b>
          <span>
            있는 그대로의 값. <code>gray-800</code> = #555555, <code>green-500</code> = #6eb92b
          </span>
        </div>
        <div className="hl">
          <b>의미 semantic</b>
          <span>
            무엇에 쓰는지. <code>fg-neutral-muted</code>(설명 글), <code>stroke-neutral-weak</code>(옅은 선)
          </span>
        </div>
        <div>
          <b>역할 role</b>
          <span>
            어느 자리인지. <code>text-section-title</code>(구간 제목 40), <code>space-label-title</code>(라벨 → 제목 8)
          </span>
        </div>
      </div>

      <H2 id="naming">이름 읽는 법</H2>
      <div className="dsx-tokname">
        <span>
          <b>--opk</b>
          <small>OPK 토큰</small>
        </span>
        <span>
          <b>color</b>
          <small>종류</small>
        </span>
        <span>
          <b>fg</b>
          <small>어디에 (글자)</small>
        </span>
        <span>
          <b>neutral</b>
          <small>성격 (무채색)</small>
        </span>
        <span>
          <b>muted</b>
          <small>세기 (한 단계 약하게)</small>
        </span>
      </div>
      <Table
        head={["자리", "고를 수 있는 말", "뜻"]}
        rows={[
          ["종류", "color / font-size / font-weight / dimension / radius / duration / timing-function", "무엇에 대한 값인지 (SEED 와 같음)"],
          ["어디에 (색)", "fg / bg / stroke", "글자 / 바탕 / 선"],
          ["성격", "neutral / brand / critical", "무채색 / OPK 초록 / 오류"],
          ["세기", "(없음) / muted / subtle / disabled / placeholder", "글자: 진함 → 옅음"],
          ["", "layer-default / weak / solid / inverted", "바탕: 기본 / 옅은 회색 / 채움 / 어두운 구간"],
          ["", "weak / muted / contrast / solid / focus-ring", "선: 옅음 / 입력칸 / 진함 / 초록, 오류 / 초점"],
          ["상태", "-pressed", "누름, 올림"],
        ]}
      />

      <H2 id="seed">SEED 와 같은 이름, OPK 의 값</H2>
      <P>이름과 단계는 당근 SEED 그대로예요. 앞머리만 --opk- 이고, 값은 OPK 규칙이에요. SEED 문서나 피그마 키트의 이름을 그대로 읽으면 돼요.</P>
      <Table
        head={["SEED", "OPK", "값"]}
        mono={[0, 1]}
        rows={[
          ["--seed-color-fg-neutral-muted", "--opk-color-fg-neutral-muted", "#555555 (SEED 와 값은 다름)"],
          ["--seed-font-size-t5", "--opk-font-size-t5", "16px (같음)"],
          ["--seed-dimension-x4", "--opk-dimension-x4", "16px (같음)"],
          ["--seed-duration-d4", "--opk-duration-d4", "0.2s (같음)"],
          ["--seed-radius-full", "--opk-radius-full", "9999px (같음)"],
        ]}
      />
      <h3 className="dsx-h3">OPK 확장 — SEED 에 없는 이름</h3>
      <Table
        head={["토큰", "왜"]}
        mono={[0]}
        rows={[
          ["--opk-font-weight-semibold (600)", "OPK 는 600 까지만 써요. SEED bold 700 은 쓰지 않아요"],
          ["--opk-font-size-t15 (64)", "홈 큰 문구. SEED 는 t14(48)까지"],
          ["--opk-radius-none (0)", "카드, 입력칸, 상자는 직각"],
          ["--opk-color-palette-gray-1100", "잉크보다 깊은 어두운 구간 바탕"],
          ["--opk-color-fg-neutral-inverted-muted / -subtle", "어두운 바탕 글자 3단계"],
          ["--opk-color-fg-brand-inverted, --opk-color-stroke-neutral-inverted", "어두운 바탕 초록 글, 선"],
          ["--opk-glass-*", "사진 위 유리 버튼, 배지"],
          ["--opk-text-* / --opk-space-* / --opk-size-*", "자리별 역할 토큰 (구간 제목, 라벨 → 제목 간격, 누르는 곳)"],
        ]}
      />

      <H2 id="choose">고르는 순서</H2>
      <Table
        head={["순서", "찾을 곳", "예"]}
        rows={[
          ["1", "역할 토큰 — 이 자리에 정해진 값이 있나?", "구간 제목이면 text-section-title"],
          ["2", "의미 토큰 — 이 뜻의 색 / 선이 있나?", "설명 글이면 fg-neutral-muted"],
          ["3", "원색 / 단계 토큰 — 단계 안에서 고르기", "간격이면 dimension-x1 / x2 / x3 (4 / 8 / 12px) …"],
          ["4", "없으면 새로 만들기 — 숫자를 바로 쓰지 않고 이름부터", "변경 기록에 남기고 문서에 더하기"],
        ]}
      />

      <H2 id="index">토큰 한눈에</H2>
      <Table
        head={["종류", "들어 있는 것", "자세히"]}
        rows={[
          ["색", "원색 14 (회색 9, 초록 4, 빨강 1) / 의미 글자 11, 바탕 7, 선 7", <a key="c" href="/ds/foundations/color">색 →</a>],
          ["글자", "크기 t2 ~ t15 (12 ~ 64) / 굵기 400, 500, 600 / 자리별 역할", <a key="t" href="/ds/foundations/typography">글자 →</a>],
          ["간격", "x1 ~ x60 (4 ~ 240px, x1 = 4px) / 자리별 역할", <a key="s" href="/ds/foundations/spacing">간격 →</a>],
          ["모서리", "직각, 끝까지 둥글게", <a key="r" href="/ds/foundations/radius">모서리 →</a>],
          ["크기", "누르는 곳 44, 버튼 48 / 40, 배지 28, 칩 26, 재생 36", <a key="z" href="/ds/foundations/spacing#tap">누르는 곳 →</a>],
          ["유리", "버튼 바탕, 올림, 배지 바탕, 선, 흐림", <a key="g" href="/ds/foundations/photo">사진 위 유리 →</a>],
          ["움직임", "duration-d4 / d5, 사진 확대 곡선과 시간, 배율", <a key="m" href="/ds/foundations/motion">움직임 →</a>],
        ]}
      />
      <Note>시안에서 토큰에 없는 숫자가 필요하면, 먼저 가장 가까운 토큰으로 맞춰 보고, 그래도 안 되면 새 토큰을 제안해 주세요.</Note>
    </>
  );
}

/* ── 시작하기: 화면 점검표 ── */
const CHECK: [string, string[]][] = [
  ["색", ["한 계열은 한 값 — 블랙 #151715, 회색 글 #555, 회색 면 #f5f5f5, 선 #e1e1e1 (웜그레이, 베이지 X)", "초록 #6eb92b 는 점, 선, 체크에만. 초록 글자는 진초록", "흰 바탕 본문 글자는 #555 이상 진하게"]],
  ["글자", ["구간 제목은 PC 40 / 폰 28, 600", "자간을 넓히지 않았나 (영문 라벨 포함)", "폰에서 12px 아래 글자가 없나"]],
  ["간격과 배치", ["구간 위아래 폰 72 / PC 120", "라벨 + 제목은 바짝, 본문은 넓게, 다음 덩어리는 더 넓게", "폰에서 가로로 넘치는 곳이 없나"]],
  ["모양", ["카드, 입력칸, 상자는 직각 / 버튼, 칩, 배지만 둥글게", "그림자가 없나. 회색 바탕 위 흰 카드에 선이 없나"]],
  ["사진", ["사진 위 버튼은 흰 유리, 배지는 검정 유리", "사진 위 꼬리표는 검정 유리 알약 하나 모양인가 (「AI 연출 이미지」 배지는 11-26 부터 쓰지 않음)", "3D 영상이 저절로 재생되지 않나 (폰은 ▶)"]],
  ["버튼과 링크", ["실제 행동은 채운 알약 하나, 목록 아래는 선 알약, 카드 안은 글 링크", "라벨이 무엇을 하는지 + 대상, 2 ~ 8자"]],
  ["문구", ["가운뎃점 대신 「 / 」나 쉼표", "소비자 페이지는 해요체, 엔터프라이즈는 하십시오체"]],
  ["누구나", ["누르는 곳 44px 이상", "글자 대비, 키보드 초점이 보이나", "움직임 줄이기 설정에서 영상, 효과가 꺼지나"]],
];
export function Checklist() {
  return (
    <>
      <PageHead en="Checklist" title="화면 점검표" desc="새 화면이나 고친 화면을 내보내기 전에 확인해요. 폰(375)과 PC(1440) 두 크기로 직접 열어 봐요." />
      {CHECK.map(([t, items], i) => (
        <section key={t}>
          <H2 id={`c${i + 1}`} toc={t}>
            {t}
          </H2>
          <div style={{ marginTop: 16 }}>
            <CheckList items={items} />
          </div>
        </section>
      ))}
      <Note>숫자로 확인할 수 있는 것(글자 크기, 간격, 색)은 눈대중 대신 숫자로 확인해요. 숫자가 같아도 눈에 다르게 보이면 숫자를 틀어 맞춰요(시각 보정).</Note>
    </>
  );
}

/* ── 시작하기: 원칙 ── */
export function Principles() {
  const P3 = [
    { k: "01", t: "사진이 먼저", d: "문은 실물을 봐야 고를 수 있어요. 화면 요소는 사진을 가리지 않게 물러서 있고, 사진 위에는 유리(흐림)로만 올려요. 폰에서 3D 영상도 실사를 먼저 보여 주고 ▶ 를 눌러야 재생해요." },
    { k: "02", t: "초록은 점과 선", d: "OPK 초록(#6eb92b)은 작은 점 / 선 / 체크에만 써요. 글자에 초록이 필요하면 읽히는 진초록(#478419)을 써요. 넓은 면을 초록으로 칠하지 않아요." },
    { k: "03", t: "버튼은 자리로 정해요", d: "실제 행동(상담 신청)은 채운 알약, 목록 아래 혼자 있는 버튼은 선 알약, 제목 옆과 카드 안은 글 링크. 같은 자리면 어느 페이지든 같은 모양이에요." },
    { k: "04", t: "직각 상자, 둥근 손잡이", d: "카드 / 입력칸 / 상자는 직각, 누르는 것(버튼 / 칩 / 배지 / 아이콘 원)만 둥글게. 둥근 모양이 「누를 수 있다」는 신호가 돼요." },
    { k: "05", t: "숫자보다 눈", d: "숫자가 같아도 눈에 다르게 보이면 숫자를 틀어 맞춰요. 화살표 버튼은 왼 24 / 오 20, 사진 위 배지는 끝에서 16 안쪽." },
  ];
  return (
    <>
      <PageHead en="Principles" title="디자인 원칙" desc="토큰과 부품으로 다 정할 수 없는 순간에 돌아오는 기준이에요." />
      {P3.map((p) => (
        <section key={p.k}>
          <H2 id={`p${p.k}`} toc={p.t}>
            <span style={{ color: "var(--opk-color-fg-brand)", marginRight: 4 }}>{p.k}</span> {p.t}
          </H2>
          <P>{p.d}</P>
        </section>
      ))}
    </>
  );
}
