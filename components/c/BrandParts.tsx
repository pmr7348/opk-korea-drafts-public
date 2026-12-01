import { thumb } from "@/components/site/thumb";
import { SubSecHead } from "@/components/site/sub";

/**
 * 11-23 기획(dasom-v2) 브랜드 구간을 v3 결로 — 연대기(BChronFlow) · 일반 중문과 비교 · 달고 난 뒤의 약속(BPromise).
 * 연대기 사진은 기획의 연출 이미지(gak media/chron) — 「연출 이미지」 표시. 연혁 1993 · 2003 · 2007 은 opk.cc 기준, 나머지는 본사 확인 전 (가)
 */
export type ChronItem = { y: string; en: string; t: string; d: string; img: string; so?: string };

export function BrandChron({ title, note, items }: { title: React.ReactNode; note: string; items: ChronItem[] }) {
  return (
    <section className="sg-sec bc">
      <SubSecHead title={title} note={note} />
      <ol className="g4 bc-list">
        {items.map((c, i) => (
          <li key={c.y} data-rv style={{ ["--d" as string]: `${(i % 4) * 0.06}s` }}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={thumb(c.img)} alt="" loading="lazy" decoding="async" />
              <figcaption className="sg-note">AI 연출 이미지</figcaption>
            </figure>
            <p className="bc-y">
              {c.y}
              <span>{c.en}</span>
            </p>
            <h3>{c.t}</h3>
            <p className="bc-d">{c.d}</p>
            {c.so && (
              <p className="bc-so">
                <b>그래서</b>
                {c.so}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

const X = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
);
const V = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8.5 6.5 12 13 4.5" />
  </svg>
);

const ROWS = [
  { k: "닫힐 때", a: "끝에서 쾅 부딪힐 수 있어요", b: "끝에서 속도를 줄여 천천히 멈춰요" },
  { k: "손끼임", a: "닫히는 끝에서 손이 낄 수 있어요", b: "끝에서 속도가 줄고 고무로 마감해 덜 위험해요" },
  { k: "바닥", a: "높은 바닥 레일이나 문턱이 생길 수 있어요", b: "낮은 레일이나 레일 없는 행거도어도 고를 수 있어요" },
  { k: "흔들림", a: "열고 닫을 때 덜컹거릴 수 있어요", b: "네 바퀴가 문을 잡아 반듯하게 움직여요" },
  { k: "부품 공급", a: "부품이 단종되면 고치기 어려울 수 있어요", b: "단종 뒤에도 7년 동안 부품을 공급해요" } /* (가) PH-036 */,
];

/** 매일 쓰면 차이가 나는 다섯 가지 — 항목 | 일반적인 중문 ✕ | OPK 시스템 ✓ */
export function BrandCompare() {
  return (
    <section className="sg-sec bp-cmp">
      <SubSecHead title="매일 쓰면 차이가 나는 다섯 가지" note="제품과 시공에 따라 다를 수 있어요. 상담 때 우리 집 기준으로 비교해 드려요." />
      <div className="bp-table" role="table" aria-label="일반적인 중문과 OPK 시스템 비교" data-rv>
        <div className="bp-row bp-th" role="row">
          <span role="columnheader">항목</span>
          <span role="columnheader">일반적인 중문</span>
          <span role="columnheader">OPK 시스템</span>
        </div>
        {ROWS.map((r) => (
          <div key={r.k} className="bp-row" role="row">
            <b role="rowheader">{r.k}</b>
            <p role="cell" className="bp-b">
              <i>{X}</i>
              {r.a}
            </p>
            <p role="cell" className="bp-a">
              <i>{V}</i>
              {r.b}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** 달고 난 뒤의 약속 세 가지 — 보증 · A/S · 부품 */
export function BrandAfter({ warranty }: { warranty: string }) {
  const items = [
    { k: "보증", v: warranty, d: "설치한 날부터 무상으로 고쳐 드려요." },
    { k: "A/S", v: "문에 붙은 QR로 접수", d: "찍으면 설치한 OPK 마스터와 문 구성이 뜨고, 그 화면에서 바로 A/S를 접수해요." },
    { k: "부품", v: "단종 뒤 7년 부품 공급", d: "바퀴와 레일, 끝에서 멈추는 장치를 OPK가 만들어서 그 부품만 바꿔 끼울 수 있어요." },
  ];
  return (
    <section className="sg-sec bp-after">
      <SubSecHead title="달고 난 뒤의 약속 세 가지" note="보증 기간과 범위는 보증서에 적어 드려요." link={{ href: "/brand/care", label: "끝까지 책임 자세히" }} />
      <ul className="g4 bp-after-list">
        {items.map((c, i) => (
          <li key={c.k} data-rv style={{ ["--d" as string]: `${i * 0.07}s` }}>
            <p className="bp-ak">{String(i + 1).padStart(2, "0")} {c.k}</p>
            <b>{c.v}</b>
            <p>{c.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
