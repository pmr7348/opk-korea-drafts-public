import Link from "next/link";
import type { ReactNode } from "react";
import { CheckList, DataTable, InfoRows, Steps } from "@/design-system/custom";
import { H2, P, PageHead } from "./blocks";
import { TABS, hrefOf } from "./nav";

/*
 * 개요 페이지 (11-26) — montage.wanted.co.kr/docs/components · /docs/foundations 구성을 따름
 * 컴포넌트: 묶음별 썸네일 카드 격자(썸네일은 같은 ods-* 클래스로 그린 정적 모양 — 카드 링크 안에 누르는 요소를 겹치지 않으려고)
 * 파운데이션: OPK 재료로 만든 대표 그림 + 「기본 재료」 이름 · 한 줄 설명 목록
 */

const ARR = <span className="ods-btn__arrow">→</span>;
const PHOTO = "url(/media/doors/hidden-hanger-1.jpg) center/cover, #9a9a95";
const Ph = ({ children, h = 96, w = 168 }: { children?: ReactNode; h?: number; w?: number }) => (
  <span style={{ position: "relative", display: "block", width: w, height: h, background: PHOTO }}>{children}</span>
);
const chev = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const line = (w: number, c = "#e1e1e1", h = 6) => <i style={{ display: "block", width: w, height: h, background: c }} />;

/* 부품마다 썸네일 — 실제 부품 CSS 그대로, 정적 */
const THUMB: Record<string, ReactNode> = {
  "components/button": (
    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <span className="ods-btn ods-btn--fill ods-btn--arrow">상담 신청{ARR}</span>
      <span className="ods-btn ods-btn--line ods-btn--medium">모두 보기</span>
    </span>
  ),
  "components/text-link": <span className="ods-link">거실 문 자세히 보기{ARR}</span>,
  "components/play-button": (
    <Ph>
      <span className="ods-play" style={{ position: "absolute", left: 12, bottom: 12 }}>
        <svg viewBox="0 0 12 12"><path d="M3.5 2.2 10 6l-6.5 3.8z" /></svg>
      </span>
    </Ph>
  ),
  "components/tabs": (
    <span style={{ display: "flex", gap: 20, fontSize: 15 }}>
      <b style={{ paddingBottom: 8, fontWeight: 600, boxShadow: "inset 0 -2px #151715" }}>전체 21</b>
      <span style={{ color: "#555", fontWeight: 500 }}>카탈로그 9</span>
      <span style={{ color: "#555", fontWeight: 500 }}>도면 4</span>
    </span>
  ),
  "components/breadcrumb": (
    <span className="ods-crumb">
      <ol>
        <li>도어<i className="ods-crumb__sep">›</i></li>
        <li>중문 종류<i className="ods-crumb__sep">›</i></li>
        <li><span aria-current="page">디자인</span></li>
      </ol>
    </span>
  ),
  "components/section-bar": (
    <span style={{ display: "flex", gap: 20, width: 220, padding: "0 12px", background: "#fff", borderBottom: "1px solid #e1e1e1", fontSize: 14 }}>
      <span style={{ padding: "14px 0", color: "#555" }}>구성</span>
      <b style={{ padding: "14px 0", fontWeight: 600, boxShadow: "inset 0 -2px #151715" }}>움직임</b>
      <span style={{ padding: "14px 0", color: "#555" }}>미리 볼 점</span>
    </span>
  ),
  "components/pagination": (
    <span className="ods-pager__in">
      <span className="ods-pager__arrow" style={{ color: "#999" }}>{chev("M10 3 5 8l5 5")}</span>
      <span className="ods-pager__n" aria-current="page">1</span>
      <span className="ods-pager__n">2</span>
      <span className="ods-pager__n">3</span>
      <span className="ods-pager__arrow">{chev("m6 3 5 5-5 5")}</span>
    </span>
  ),
  "components/icon-button": (
    <span style={{ display: "flex", gap: 12 }}>
      <span className="ods-ibtn ods-ibtn--line ods-ibtn--md ods-ibtn--dir-prev">{chev("M10 3 5 8l5 5")}</span>
      <span className="ods-ibtn ods-ibtn--line ods-ibtn--md ods-ibtn--dir-next">{chev("m6 3 5 5-5 5")}</span>
      <span className="ods-ibtn ods-ibtn--ghost ods-ibtn--md">{chev("M4 4l8 8M12 4l-8 8")}</span>
    </span>
  ),
  "components/slide-dots": (
    <Ph>
      <span className="ods-dots ods-dots--horizontal ods-dots--light" style={{ position: "absolute", left: "50%", bottom: 14, transform: "translateX(-50%)" }}>
        <span className="ods-dots__i" aria-current="true" />
        <span className="ods-dots__i" />
        <span className="ods-dots__i" />
        <span className="ods-dots__i" />
      </span>
    </Ph>
  ),
  "components/sheet": (
    <span style={{ display: "grid", placeItems: "center", width: 200, height: 112, background: "rgba(21,23,21,.5)" }}>
      <span style={{ width: 150, background: "#fff" }}>
        <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", borderBottom: "1px solid #e1e1e1", fontSize: 11, fontWeight: 600 }}>
          내 문 맞춰 보기<span style={{ fontSize: 10 }}>✕</span>
        </span>
        <span style={{ display: "grid", gap: 5, padding: 10 }}>
          {line(110)}
          {line(80)}
        </span>
      </span>
    </span>
  ),
  "components/action-bar": (
    <span className="ods-abar" style={{ width: 230, padding: "8px 12px" }}>
      <span className="ods-abar__t">
        <small style={{ fontSize: 11 }}>퍼펙트 슬라이딩</small>
        <b style={{ fontSize: 14 }}>밀크 라인</b>
      </span>
      <span className="ods-btn ods-btn--fill ods-btn--medium">상담 신청</span>
    </span>
  ),
  "components/fab": (
    <span className="ods-fab ods-fab--solid">
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 5.5h12v8H9l-3 2.5v-2.5H4z" /></svg>
      상담 신청
    </span>
  ),
  "components/chip": (
    <span style={{ display: "flex", gap: 8 }}>
      <span className="dsx-fakechip">오전</span>
      <span className="dsx-fakechip on">오후</span>
      <span className="dsx-fakechip">상관없음</span>
    </span>
  ),
  "components/choice-card": (
    <span style={{ display: "flex", gap: 10, alignItems: "center", width: 200, padding: 8, background: "#fff", outline: "2px solid #151715", outlineOffset: -2 }}>
      <span style={{ position: "relative", width: 52, height: 52, flex: "none", background: "#efefef url(/media/contact/ct-call.webp) center/cover" }}>
        <span style={{ position: "absolute", left: 4, top: 4, display: "grid", placeItems: "center", width: 18, height: 18, borderRadius: 9, background: "#6eb92b", color: "#fff", fontSize: 10 }}>✓</span>
      </span>
      <span style={{ display: "grid", gap: 2 }}>
        <small style={{ fontSize: 10, fontWeight: 600, color: "#478419" }}>CALL</small>
        <b style={{ fontSize: 14, fontWeight: 500, color: "#478419" }}>전화 상담</b>
      </span>
    </span>
  ),
  "components/checkbox": (
    <span style={{ display: "grid", gap: 10, fontSize: 14 }}>
      <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <i style={{ display: "grid", placeItems: "center", width: 18, height: 18, background: "#151715", color: "#fff", fontSize: 11, fontStyle: "normal" }}>✓</i>개인정보 동의 (필수)
      </span>
      <span style={{ display: "flex", gap: 8, alignItems: "center", color: "#555" }}>
        <i style={{ width: 18, height: 18, boxShadow: "inset 0 0 0 1px #999" }} />소식 받기 (선택)
      </span>
    </span>
  ),
  "components/text-field": (
    <span style={{ display: "grid", gap: 6, width: 200, fontSize: 13 }}>
      <b style={{ fontWeight: 500 }}>휴대폰 번호</b>
      <span style={{ padding: "9px 10px", background: "#fff", boxShadow: "inset 0 0 0 1px #999", color: "#999" }}>01012345678</span>
    </span>
  ),
  "components/section-head": (
    <span style={{ display: "grid", gap: 6, width: 210 }}>
      <small style={{ fontSize: 11, fontWeight: 600, color: "#478419", textTransform: "uppercase" }}>Showroom</small>
      <b style={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.3 }}>쇼룸에서 직접 열어 보세요</b>
      {line(170)}
    </span>
  ),
  "components/card": (
    <span style={{ display: "grid", gap: 6, width: 130 }}>
      <span style={{ display: "block", width: 130, height: 78, background: "url(/media/doors/perfect-sliding-1.jpg) center/cover, #efefef" }} />
      <small style={{ fontSize: 10, fontWeight: 600, color: "#478419" }}>Perfect sliding</small>
      <b style={{ marginTop: -4, fontSize: 13, fontWeight: 600 }}>퍼펙트 슬라이딩</b>
    </span>
  ),
  "components/badge": (
    <Ph>
      <span className="ods-badge ods-badge--photo" style={{ position: "absolute", right: 10, bottom: 10 }}>전시 예정</span>
    </Ph>
  ),
  "components/check": <CheckList items={["바닥 레일이 없어요", "부품 5년 무상 보증"]} />,
  "components/faq": (
    <span style={{ display: "grid", width: 230, borderTop: "1px solid #e1e1e1", fontSize: 13 }}>
      {["실측비는 얼마인가요?", "레일 청소는 어떻게 하나요?"].map((q) => (
        <span key={q} style={{ display: "grid", gridTemplateColumns: "20px 1fr 12px", gap: 8, padding: "11px 0", borderBottom: "1px solid #e1e1e1", alignItems: "center" }}>
          <b style={{ color: "#478419", fontWeight: 600 }}>Q</b>
          <span>{q}</span>
          <span>+</span>
        </span>
      ))}
    </span>
  ),
  "components/table": (
    <span style={{ display: "block", width: 240, fontSize: 12, zoom: 0.85 }}>
      <DataTable head={["항목", "문 브랜드", "공장"]} rows={[["공급", "시스템 규격", "골조 규격"], ["최소 주문", "1세트", "협의"]]} />
    </span>
  ),
  "components/steps": (
    <span style={{ display: "block", width: 220, zoom: 0.8 }}>
      <Steps items={[{ t: "어떻게 상담할까요?" }, { t: "언제가 편하세요?" }]} />
    </span>
  ),
  "components/info-rows": (
    <span style={{ display: "block", width: 250, zoom: 0.75 }}>
      <InfoRows rows={[{ k: "프레임", v: "밀크 화이트" }, { k: "유리", v: "투명 유리" }]} />
    </span>
  ),
  "components/callout": (
    <span style={{ display: "grid", gap: 4, width: 220, padding: "12px 14px", background: "#fff", fontSize: 12, lineHeight: 1.5 }}>
      <b style={{ fontWeight: 600 }}>쇼룸은 오픈 준비 중이에요</b>
      <span style={{ color: "#555" }}>지금은 전화 상담과 집 방문 실측을 신청할 수 있어요.</span>
    </span>
  ),
};

const GROUP_EN: Record<string, string> = { 행동: "Actions", 이동: "Navigation", "화면 위에 뜨는 것": "Overlay", "고르기와 입력": "Selection & Input", 내용: "Contents", 알림: "Feedback" };

/* ═════════ 컴포넌트 개요 ═════════ */
export function ComponentsOverview() {
  const tab = TABS.find((t) => t.key === "components")!;
  const n = tab.groups.reduce((a, g) => a + g.items.length, 0);
  const seed = tab.groups.reduce((a, g) => a + g.items.filter((i) => i.badge === "SEED").length, 0);
  return (
    <>
      <PageHead
        en="Components"
        title="컴포넌트"
        desc={`화면을 만드는 부품 ${n}개예요. SEED 부품 ${seed}개는 동작을 SEED 가 맡고 모양만 OPK 로 덮었고, 나머지 ${n - seed}개는 OPK 기획 의도에 맞춰 만든 커스텀 부품이에요. 모든 상세 페이지가 같은 틀(언제 쓰나, 구조, 상태, 사이트 반영, 토큰)로 되어 있어요.`}
      />
      {/* 11-26 브랜드 2차 — 퍼펙트 슬라이딩처럼 여러 짝이 겹친 유리문. 짝마다 묶음 이름 / 개수, 누르면 그 묶음으로 */}
      <nav className="dsx-panels" aria-label="부품 묶음">
        <i className="dsx-panels-track" aria-hidden="true" />
        <div className="dsx-panels-row">
          {tab.groups.map((g, i) => (
            <a key={g.title} href={`#g-${GROUP_EN[g.title]?.toLowerCase().replace(/[^a-z]+/g, "-") ?? g.title}`} className="dsx-panel" style={{ zIndex: tab.groups.length - i }}>
              <small>{GROUP_EN[g.title]}</small>
              <b>{g.title}</b>
              <em>{g.items.length}</em>
            </a>
          ))}
        </div>
        <p className="dsx-panels-cap">퍼펙트 슬라이딩 도어처럼 여러 짝이 한 레일 위에 겹쳐 있어요. 짝을 누르면 그 묶음으로 가요.</p>
      </nav>
      {tab.groups.map((g) => (
        <section key={g.title}>
          <H2 id={`g-${GROUP_EN[g.title]?.toLowerCase().replace(/[^a-z]+/g, "-") ?? g.title}`} toc={g.title}>
            {g.title}
            <small className="dsx-ov-en">{GROUP_EN[g.title]}</small>
          </H2>
          <div className="dsx-ov-grid">
            {g.items.map((i) => (
              <Link key={i.slug} href={hrefOf(i.slug)} className="dsx-ov-card">
                <span className="dsx-ov-thumb" aria-hidden="true">
                  <span className="dsx-ov-thumb-in">{THUMB[i.slug] ?? <b>{i.title}</b>}</span>
                </span>
                <span className="dsx-ov-name">
                  <b>{i.title}</b>
                  <small>{i.en}</small>
                  {i.badge && <em className={`dsx-src dsx-src-${i.badge.toLowerCase()}`}>{i.badge}</em>}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

/* ═════════ 파운데이션 개요 ═════════ */
const FOUND_DESC: Record<string, string> = {
  "foundations/color": "한 계열은 한 값 — 블랙, 회색 글, 회색 면, 선이 하나씩, 초록은 점과 선에만.",
  "foundations/typography": "Jost 와 Pretendard, 굵기 세 가지. 홈보다 큰 제목은 없고 자간은 넓히지 않아요.",
  "foundations/spacing": "4 단위로 쌓고, 가까운 것은 바짝, 다른 덩어리는 넓게. 구간 리듬 폰 72 / PC 120.",
  "foundations/layout": "본문 폭과 좌우 여백, 화면 나눔. 폰은 한 줄씩 크게, PC 는 넓게.",
  "foundations/radius": "둘뿐 — 상자는 직각, 누르는 것은 끝까지 둥글게.",
  "foundations/elevation": "높낮이는 그림자 대신 바탕색과 선 하나로. 화면은 평평하게.",
  "foundations/photo": "사진 위 버튼과 배지는 칠하지 않고 흐린 유리로. 사진이 주인공.",
  "foundations/iconography": "아이콘은 적게 — 화살표, 체크, 재생 정도. 뜻은 글이 말해요.",
  "foundations/motion": "정보를 보태는 곳에만. 올리면 사진만 1.05, 3D 는 원할 때만.",
  "foundations/writing": "기술자가 쇼룸에서 고객에게 직접 설명하는 말 — 과장 없이, 고객 눈높이로.",
};

export function FoundationsOverview() {
  const tab = TABS.find((t) => t.key === "foundations")!;
  const items = tab.groups.flatMap((g) => g.items);
  return (
    <>
      <PageHead en="Foundations" title="파운데이션" desc="모든 화면이 함께 쓰는 가장 작은 단위예요. 색, 글자, 간격, 모서리 같은 값이 먼저 정해지고, 부품은 이 값만 써서 만들어요." />
      <div className="dsx-ov-hero" aria-hidden="true">
        <span className="h-black" />
        <span className="h-gray">
          <i />
          <i />
          <i />
        </span>
        <span className="h-photo">
          <em>전시 예정</em>
        </span>
        <span className="h-pill">
          상담 신청<b>→</b>
        </span>
        <span className="h-green">
          <i />
        </span>
      </div>
      <H2 id="base" toc="기본 재료">
        기본 재료
        <small className="dsx-ov-en">Base material</small>
      </H2>
      <P>각 재료를 누르면 기준, 토큰, 사이트 점검 결과를 자세히 볼 수 있어요.</P>
      <ul className="dsx-ov-rows">
        {items.map((i) => (
          <li key={i.slug}>
            <Link href={hrefOf(i.slug)}>
              <b>{i.title}</b>
              <small>{i.en}</small>
              <span>{FOUND_DESC[i.slug]}</span>
              <i aria-hidden="true">→</i>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
