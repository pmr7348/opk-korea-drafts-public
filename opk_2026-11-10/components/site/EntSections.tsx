import Link from "next/link";
import {
  combos,
  entChain,
  entPartners,
  entProcess,
  entRoles,
  entValue,
  hwLineup,
  liveMethods,
  masterInfo,
  partnerBrands,
  partnerKit,
  resources,
  sampleBoxes,
} from "@/content/site";
import { thumb } from "@/components/site/thumb";
import { AiBadge } from "@/design-system/custom"; // 11-26: 사진 배지 = 디자인 시스템 부품 하나

/**
 * 엔터프라이즈 구간 (11/05 PM 2차 — 시안 반영 · 실사 중심, 움직임 설명만 2D)
 * 홈: EntRoles(역할로 고르는 입구 · 사진) · ValueChain(OPK→코리아→파트너→소비자 2D 흐름) · EntValue · EntProcess · KeyResources (EntFaq 는 11-26 쓰지 않아 지움 — 엔터프라이즈 자주 묻는 질문을 다시 쓰면 FaqItem 으로)
 * 파트너: EntPartners · PartnerKit(사진 + 목록) · BrandWall · Principles · ImagePolicy
 * 시스템: SysTabs · PartOptions(마감 · 유리 · 손잡이 칩) · ComboTable(2D 도식, 올리면 문이 열림) · HwLineup · SpecTable · SampleBoxes(사진)
 * 마스터: MasterBadge · MasterWho(사진) · MasterBlock · MasterOrders · MasterPromise(2D) · Safety
 */
const contactFor = (q: Record<string, string>) => `/enterprise/contact?${new URLSearchParams(q)}`;
const Img = ({ src, alt = "" }: { src: string; alt?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={thumb(src)} alt={alt} loading="lazy" decoding="async" />
);

/* ───── 공통: 첫 화면 사진 + 오른쪽 아래 요약 카드 ───── */
export function EntPhoto({ src, alt, word, real, card }: { src: string; alt: string; word: string; real?: boolean; card?: { title: string; items: string[]; cta: { href: string; label: string } } }) {
  return (
    <figure className="eph" data-rv>
      <div className="eph-in">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </div>
      <p className="eph-w" aria-hidden="true">
        {word}
      </p>
      {!real && <AiBadge className="sbx-image-note" />}
      {card && (
      <div className="eph-card">
        <p className="eph-card-t">{card.title}</p>
        <ol>
          {card.items.map((it, i) => (
            <li key={it}>
              <span>{it}</span>
              <em>{String(i + 1).padStart(2, "0")}</em>
            </li>
          ))}
        </ol>
        <Link href={card.cta.href}>
          {card.cta.label} <span aria-hidden="true">→</span>
        </Link>
      </div>
      )}
    </figure>
  );
}

/* ───── 홈 ───── */
export function EntRoles() {
  return (
    <ul className="er">
      {entRoles.map((r, i) => (
        <li key={r.title} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
          <Link href={r.href}>
            <figure>
              <Img src={r.img} />
              {!r.real && <AiBadge className="sbx-image-note" />}
              <span className="er-n">{String(i + 1).padStart(2, "0")}</span>
            </figure>
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
            <span className="er-go">
              {r.go} <i aria-hidden="true">→</i>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 시스템이 문이 되기까지 — 네 단계 카드를 화살표로 잇고, 단계마다 다음으로 건네는 것을 적음. 파트너 = 귀사 */
export function ValueChain() {
  return (
    <div className="vch">
      <ol className="vch-list">
        {entChain.map((c, i) => (
          <li key={c.name} data-rv data-me={c.tag === "귀사" ? "" : undefined} style={{ ["--d" as string]: `${i * 0.08}s` }}>
            <p className="vch-top">
              <em>{String(i + 1).padStart(2, "0")}</em>
              {c.tag && <span className="vch-tag">{c.tag}</span>}
            </p>
            <b>{c.name}</b>
            <span className="vch-role">{c.role}</span>
            <p className="vch-pass">
              <small>{c.pass ? (i === 2 ? "소비자에게" : "다음 단계로") : "받는 것"}</small>
              {c.pass || "완성된 문 / 시공 / A/S"}
            </p>
            {i < entChain.length - 1 && (
              <i className="vch-arrow" aria-hidden="true">
                <svg viewBox="0 0 40 12">
                  <path d="M0 6H36M31 1.5 36.5 6 31 10.5" />
                </svg>
              </i>
            )}
          </li>
        ))}
      </ol>
      <p className="vch-note">소비자 화면은 파트너의 영업 도구로도 쓸 수 있습니다.</p>
    </div>
  );
}

/** 드리는 것 그림 — 가는 선 · 흰 면 · 초록 강조, 움직임은 한 가지씩 (부품이 모임 / 문짝이 들어맞음 / 문이 밀림 / 막아 줌) */
function ValueIcon({ k }: { k: string }) {
  if (k === "one")
    return (
      <svg className="evx-ic" viewBox="0 0 200 110" aria-hidden="true">
        {[
          { y: 6, t: "골조" },
          { y: 31, t: "유리" },
          { y: 56, t: "하드웨어" },
          { y: 81, t: "손잡이" },
        ].map((p, i) => (
          <g key={p.t}>
            <rect className="f" x="6" y={p.y} width="60" height="22" rx="4" />
            <text className="t" x="44" y={p.y + 14.5}>{p.t}</text>
            <path className="m" d={`M66 ${p.y + 11}H82Q88 ${p.y + 11} 88 ${p.y + 11 + (i < 2 ? 6 : -6)}`} />
          </g>
        ))}
        {/* 부품 글리프 */}
        <path d="M13 11v12h5M13 11h5" />
        <rect x="12" y="36" width="10" height="12" rx="1" />
        <path className="m" d="M14 46l6-8" />
        <circle cx="17" cy="67" r="4" />
        <path d="M11 71.5H23" />
        <path d="M17 85v14" strokeWidth="2.4" />
        <path className="m" d="M88 23V95" />
        <path d="M88 59H120" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} className="gf" r="2.6">
            <animateMotion dur="3.2s" begin={`${i * 0.8}s`} repeatCount="indefinite" path={`M66 ${17 + i * 25}H88V59H120`} />
          </circle>
        ))}
        <rect className="g" x="120" y="28" width="72" height="62" rx="7" />
        <path className="gs" d="M120 44H192" />
        <path d="M134 56l10-5 10 5v14l-10 5-10-5ZM134 56l10 5 10-5M144 61v14" />
        <text className="t tg" x="174" y="39">한곳</text>
        <circle className="gf" cx="176" cy="68" r="7" />
        <path className="ck" d="M172.5 68l2.5 2.5 4.5-5" />
      </svg>
    );
  if (k === "plan")
    return (
      <svg className="evx-ic" viewBox="0 0 200 110" aria-hidden="true">
        <rect className="f" x="8" y="4" width="128" height="102" rx="3" />
        <path className="m" d="M8 16H136M20 4V106" />
        <path className="wall" d="M34 26H122V84H102M70 84H34Z" />
        <path className="wall" d="M78 26V54" />
        <path className="m" d="M34 56H78" strokeDasharray="2 3" />
        {/* 문 자리 · 치수 */}
        <path className="m" d="M70 93H102M70 90V96M102 90V96" />
        <text className="t" x="86" y="103">1,200</text>
        <rect className="slot" x="70" y="80" width="32" height="8" rx="1" />
        <g className="evx-panel">
          <rect className="g" x="70" y="81" width="17" height="3" />
          <rect className="g" x="85" y="84.5" width="17" height="3" />
        </g>
        <path className="gs dash" d="M136 55H150" />
        <rect className="g" x="150" y="22" width="44" height="66" rx="6" />
        <text className="t big" x="172" y="52">3S</text>
        <text className="t tg" x="172" y="66">제안</text>
        <circle className="gf" cx="172" cy="78" r="6" />
        <path className="ck" d="M169 78l2 2 4-4.4" />
      </svg>
    );
  if (k === "teach")
    return (
      <svg className="evx-ic" viewBox="0 0 200 110" aria-hidden="true">
        {/* 문틀 · 레일 · 밀리는 문짝 */}
        <path d="M118 10H190V104M118 10V104" />
        <path className="rail" d="M114 16H194" />
        <g className="evx-door">
          <rect className="f" x="124" y="19" width="30" height="83" rx="1" />
          <path className="m" d="M128 26l8-6M128 38l18-14" />
          <path d="M149 52v14" strokeWidth="2.2" />
        </g>
        <rect className="glass" x="156" y="19" width="30" height="83" rx="1" />
        {/* 교육하는 사람 */}
        <circle cx="34" cy="28" r="8" />
        <path d="M18 74c0-18 7-30 16-30s16 12 16 30" />
        <path className="gs" d="M46 54L104 40" strokeDasharray="3 4" />
        <circle className="gf" cx="106" cy="39.5" r="3" />
        {/* 배우는 사람 · 수평계 */}
        <circle cx="78" cy="58" r="7" />
        <path d="M64 100c0-15 6-25 14-25s14 10 14 25" />
        <rect className="f" x="60" y="86" width="42" height="9" rx="2" />
        <rect className="g" x="76" y="88" width="10" height="5" rx="2.5" />
        <circle className="gf evx-bub" cx="81" cy="90.5" r="1.6" />
        {/* 말풍선 */}
        <path className="f" d="M6 6h40a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H22l-6 6v-6H6a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z" />
        <circle className="gf" cx="16" cy="15" r="1.8" />
        <circle className="gf" cx="26" cy="15" r="1.8" />
        <circle className="gf" cx="36" cy="15" r="1.8" />
      </svg>
    );
  return (
    <svg className="evx-ic" viewBox="0 0 200 110" aria-hidden="true">
      {/* 바깥에서 들어오는 영업 — 막힘 */}
      <g className="evx-hit">
        <path className="m" d="M4 34H30M24 29l6 5-6 5" />
        <path className="m" d="M196 34H170M176 29l-6 5 6 5" />
      </g>
      <path className="x" d="M36 30l7 7M43 30l-7 7M157 30l7 7M164 30l-7 7" />
      {/* 방패 */}
      <path className="g evx-shield" d="M100 4 152 18v32c0 28-22 48-52 56-30-8-52-28-52-56V18Z" />
      {/* 파트너 매장 */}
      <path className="f" d="M72 50h56v40H72Z" />
      <path d="M68 50l6-12h52l6 12Z" />
      <path className="m" d="M81 38l-3 12M94 38l-1 12M107 38l1 12M120 38l3 12" />
      <rect x="92" y="68" width="16" height="22" />
      <text className="t" x="100" y="62">파트너</text>
      {/* 가격 지킴 */}
      <path className="f" d="M128 70h18l6 7-6 7h-18Z" />
      <text className="t" x="138" y="79.5">₩</text>
      <circle className="gf" cx="150" cy="66" r="6" />
      <path className="ck" d="M147 66l2 2 4-4" />
    </svg>
  );
}

export function EntValue() {
  return (
    <ul className="evx">
      {entValue.map((v, i) => (
        <li key={v.k} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
          <div className="evx-fig">
            <ValueIcon k={v.ic} />
          </div>
          <em>{String(i + 1).padStart(2, "0")}</em>
          <b>{v.k}</b>
          <span>{v.v}</span>
          <p className="evx-proof">{v.proof}</p>
        </li>
      ))}
    </ul>
  );
}

/** 문의부터 납품까지 — 번호 원을 잇는 선 + 단계 카드(걸리는 때 · 하는 일 · 받는 것) */
export function EntProcess() {
  return (
    <ol className="eps">
      {entProcess.map((s, i) => (
        <li key={s.title} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
          <p className="eps-n">
            <i>{i + 1}</i>
          </p>
          <div className="eps-card">
            <p className="eps-when">{s.when}</p>
            <h3>{s.title}</h3>
            <p className="eps-d">{s.desc}</p>
            <p className="eps-get">
              <small>받는 것</small>
              {s.get}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function KeyResources() {
  const keys = ["OPK 시스템 카탈로그 2026", "레일 / 문짝 조합 규격표", "퍼펙트 슬라이딩 도어(3~6연동) 설치 영상"];
  const list = keys.map((k) => resources.find((r) => r.title === k)).filter((r): r is NonNullable<typeof r> => !!r);
  return (
    <ul className="ekr">
      {list.map((r, i) => (
        <li key={r.title} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
          <Link href={contactFor({ memo: `「${r.title}」 자료를 먼저 받고 싶습니다.` })}>
            <figure>
              <Img src={r.thumb} />
              <span className="kr-f">{r.format}</span>
              {r.dur && <span className="kr-d">{r.dur}</span>}
            </figure>
            <p className="ekr-cat">{r.cat}</p>
            <h3>{r.title}</h3>
            <span className="er-go">
              먼저 받기 <i aria-hidden="true">→</i>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ───── 파트너 ───── */
/** 11-16: 유형별 선 아이콘 (32 × 32, 1.4 선) */
const EP_ICON: Record<string, React.ReactNode> = {
  brand: (<path d="M5 12h22l-2 15H7zM11 12V9a5 5 0 0 1 10 0v3" />),
  factory: (<path d="M4 27V14l7 4v-4l7 4v-4l7 4V6h3v21zM9 22h3M15 22h3M21 22h3" />),
  build: (<path d="M6 27V9l10-4 10 4v18M11 13h2M19 13h2M11 18h2M19 18h2M14 27v-5h4v5" />),
  hw: (<path d="M4 9h24M11 9v3M21 9v3M8 25h16M15 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM25 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />),
};
/** 11-16: 유형별 사진 (엔터프라이즈 파트너 줄과 같은 사진) */
const EP_IMG: Record<string, string> = { brand: "/media/ent/sc-living.webp", factory: "/media/ent/sys-furn.webp", build: "/media/ent/sys-cat4.webp", hw: "/media/ent/eu-room.webp" };
const epKey = (t: string) => (/브랜드/.test(t) ? "brand" : /공장/.test(t) ? "factory" : /건설|시공/.test(t) ? "build" : "hw");
const epIcon = (t: string) => EP_ICON[/브랜드/.test(t) ? "brand" : /공장/.test(t) ? "factory" : /건설|시공/.test(t) ? "build" : "hw"];

/** 11-16 재디자인: 상자 없이 4열 — 위 굵은 선, 칸 사이 가는 선, 행(subgrid)을 맞춰 「받을 수 있는 것」 · 「시작하는 법」 · 문의가 같은 높이에 */
export function EntPartners() {
  return (
    <ul className="ep2">
      {entPartners.map((p, i) => (
        <li key={p.type} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
          {/* 11-16: 위에 사진 — 어떤 업체인지 한눈에 */}
          <figure className="ep2-ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={EP_IMG[epKey(p.type)]} alt="" loading="lazy" />
          </figure>
          <div className="ep2-top">
            <em>{String(i + 1).padStart(2, "0")}</em>
            <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {epIcon(p.type)}
            </svg>
          </div>
          <div className="ep2-name">
            <h3>{p.type}</h3>
            <p>{p.who}</p>
          </div>
          <div className="ep2-blk">
            <p className="ep2-l">받을 수 있는 것</p>
            <ul>
              {p.get.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div className="ep2-blk">
            <p className="ep2-l">시작하는 법</p>
            <p className="ep2-start">
              {p.start.split(" → ").map((t, k) => (
                <span key={t}>
                  {k > 0 && <i aria-hidden="true">→</i>}
                  {t}
                </span>
              ))}
            </p>
          </div>
          <Link href={contactFor({ type: p.type })} className="ep2-go">
            이 유형으로 문의
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 11-16 파트너가 받는 것 — 큰 사진 한 장 + 목록 대신, 항목마다 사진 카드(3열) */
const KIT_IMG = ["/media/generated/ent-kit.webp", "/media/generated/gallery-wide.webp", "/media/generated/care-install.webp", "/media/generated/ent-master.webp", "/media/generated/ent-sample-hw.webp", "/media/generated/showroom-consult.webp"];
export function PartnerKit() {
  return (
    <ol className="pk2">
      {partnerKit.map((k, i) => (
        <li key={k.k} data-rv style={{ ["--d" as string]: `${(i % 3) * 0.06}s` }}>
          <figure>
            <Img src={KIT_IMG[i % KIT_IMG.length]} alt="" />
          </figure>
          <em>{String(i + 1).padStart(2, "0")}</em>
          <b>{k.k}</b>
          <span>{k.v}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * OPK를 쓰는 브랜드 — 가안 로고 6개. 실제 파트너가 아닌 지어낸 이름이며 「가안」 꼬리표를 단다.
 * 게재 동의를 받으면 실제 로고 이미지로 바꾼다.
 */
const DRAFT_LOGOS: React.ReactNode[] = [
  <svg key="a" viewBox="0 0 160 40"><circle cx="16" cy="20" r="9" fill="none" strokeWidth="2.4" /><circle cx="16" cy="20" r="3" /><text x="34" y="26" style={{ font: "700 17px var(--en, sans-serif)", letterSpacing: ".18em" }}>AURA</text></svg>,
  <svg key="b" viewBox="0 0 160 40"><path d="M8 30V10h6v14h8" fill="none" strokeWidth="2.4" /><text x="30" y="27" style={{ font: "500 19px Georgia, serif", fontStyle: "italic" }}>Lineform</text></svg>,
  <svg key="c" viewBox="0 0 160 40"><rect x="8" y="10" width="20" height="20" fill="none" strokeWidth="2.4" /><path d="M18 10v20" strokeWidth="2.4" /><text x="38" y="26" style={{ font: "800 17px var(--kr, sans-serif)", letterSpacing: ".04em" }}>HAUS 9</text></svg>,
  <svg key="d" viewBox="0 0 160 40"><text x="10" y="27" style={{ font: "300 21px var(--en, sans-serif)", letterSpacing: "-.02em" }}>morrow</text><circle cx="84" cy="24" r="3.2" /></svg>,
  <svg key="e" viewBox="0 0 160 40"><path d="M10 28a10 10 0 0 1 20 0" fill="none" strokeWidth="2.4" /><path d="M10 28h20" strokeWidth="2.4" /><text x="38" y="27" style={{ font: "600 18px var(--en, sans-serif)" }}>ondo</text><text x="86" y="27" style={{ font: "400 11px var(--en, sans-serif)", letterSpacing: ".2em" }}>DOOR</text></svg>,
  <svg key="f" viewBox="0 0 160 40"><path d="M8 12h18M8 20h18M8 28h18M14 10v20M20 10v20" strokeWidth="1.8" /><text x="34" y="26" style={{ font: "600 16px var(--en, sans-serif)", letterSpacing: ".06em" }}>GRID &amp; CO.</text></svg>,
];

export function BrandWall() {
  return (
    <div className="ebw">
      <p className="ebw-k">OPK를 쓰는 브랜드</p>
      <ul>
        {partnerBrands.map((b, i) => (
          <li key={b.name} aria-label="가안 로고, 게재 동의 후 실제 로고로 교체">
            {DRAFT_LOGOS[i % DRAFT_LOGOS.length]}
            <span className="ebw-draft">가안</span>
          </li>
        ))}
      </ul>
      <p className="ebw-note">로고는 자리를 보여 주는 가안이에요. 참여 브랜드는 게재 동의를 받은 뒤 실제 로고로 공개합니다.</p>
    </div>
  );
}

export function Principles() {
  const items = [
    { t: "등록한 고객에게 직접 제안하지 않습니다", d: "파트너가 등록한 고객과 현장에는 등록일부터 2년 동안 OPK 코리아가 따로 제안하지 않습니다." },
    { t: "파트너의 판매 가격을 지킵니다", d: "OPK 코리아의 소비자 상담에서도 파트너 판매 가격을 흔드는 제안을 하지 않습니다." },
    { t: "같은 규격 / 같은 품질로 공급합니다", d: "파트너 규모와 관계없이 같은 OPK 시스템 규격과 검수 기준으로 공급합니다." },
  ];
  return (
    <ol className="epr epr3">
      {items.map((x, i) => (
        <li key={x.t} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
          <p className="epr-n">{String(i + 1).padStart(2, "0")}</p>
          <h3>{x.t}</h3>
          <p className="epr-d">{x.d}</p>
        </li>
      ))}
    </ol>
  );
}

/** 이미지 사용 원칙 — 빗금 띠 */
export function ImagePolicy() {
  return (
    <div className="ip" data-rv>
      <div>
        <p className="ip-k">이미지 사용 원칙</p>
        <h3>OPK 이미지는 계약한 파트너만 쓸 수 있습니다</h3>
        <p className="ip-d">브랜드 품질을 지키기 위해, 연출 이미지 원본은 계약한 파트너에게 신청을 받아 드립니다. 사이트 화면을 캡처해 쓰는 것은 삼가 주세요.</p>
      </div>
      <Link href={contactFor({ memo: "OPK 이미지 원본을 신청합니다. (계약 파트너)" })} className="ep-cta">
        이미지 원본 신청
      </Link>
    </div>
  );
}

/* ───── 시스템 & 하드웨어 ───── */
/** 11-16: 골조 · 유리 · 손잡이 — 옵션에 올리면 샘플 클로즈업으로 바뀜 (PartOptionsLive) */
export { default as PartOptions } from "@/components/site/PartOptionsLive";

/** 조합 도식 — 위에서 본 모습. 줄에 올리면 문짝이 실제로 열림 (c.css .cbi) */
function ComboIcon({ draw }: { draw: string }) {
  const wall = (x: number, w: number) => <rect className="cbi-wall" x={x} y={12} width={w} height={6} />;
  const leaf = (key: string, x: number, y: number, w: number, cls = "", style?: React.CSSProperties) => <rect key={key} className={`cbi-leaf ${cls}`} x={x} y={y} width={w} height={4} rx={0.6} style={style} />;
  const n = /^s(\d)/.exec(draw)?.[1];
  let body: React.ReactNode = null;
  if (n) {
    const k = Number(n);
    const fixed = draw.includes("f1");
    const total = k + (fixed ? 1 : 0);
    const span = 100;
    const step = span / total;
    const w = step + 2;
    body = (
      <>
        {wall(0, 10)}
        {wall(110, 10)}
        {Array.from({ length: total }, (_, i) => {
          const isFixed = fixed && i === total - 1;
          const x = Math.min(10 + step * i, 110 - w);
          const y = 21 + (total - 1 - i) * 4.4;
          // 움직이는 짝은 맨 오른쪽(고정이 있으면 고정 앞) 짝 위치로 모임
          const target = fixed ? 10 + step * (total - 2) : 10 + step * (total - 1);
          return isFixed ? leaf(`l${i}`, x, y, w, "fx") : leaf(`l${i}`, x, y, w, "mv", { ["--x" as string]: `${Math.min(target, 110 - w) - x}px` });
        })}
      </>
    );
  } else if (draw === "bi") {
    body = (
      <>
        {wall(0, 10)}
        {wall(110, 10)}
        {leaf("a", 10, 22, 50, "mv", { ["--x" as string]: "-40px" })}
        {leaf("b", 60, 22, 50, "mv", { ["--x" as string]: "40px" })}
      </>
    );
  } else if (draw === "fold") {
    body = (
      <>
        {wall(0, 10)}
        {wall(110, 10)}
        <path className="cbi-fold" d="M10 22H35H60H85H110" />
        <path className="cbi-fold2" d="M108 22L98 30L108 38L98 46L108 54" />
      </>
    );
  } else if (draw === "pivot") {
    body = (
      <>
        {wall(0, 30)}
        {wall(90, 30)}
        <g className="cbi-rot" style={{ transformOrigin: "60px 22px" }}>{leaf("p", 30, 20, 60)}</g>
        <circle className="cbi-axis" cx={60} cy={22} r={2.2} />
      </>
    );
  } else if (draw === "swing") {
    body = (
      <>
        {wall(0, 40)}
        {wall(80, 40)}
        <path className="cbi-arc" d="M80 20A40 40 0 0 1 40 58" />
        <g className="cbi-rot" style={{ transformOrigin: "40px 20px" }}>{leaf("s", 40, 18, 40)}</g>
        <circle className="cbi-axis" cx={40} cy={20} r={2.2} />
      </>
    );
  }
  return (
    <svg className={`cbi cbi-${draw}`} viewBox="0 0 120 60" aria-hidden="true">
      {body}
    </svg>
  );
}

export function ComboTable() {
  return (
    <div className="ct-wrap">
      <table className="ct">
        <thead>
          <tr>
            <th scope="col">코드</th>
            <th scope="col">도식 (위에서 본 모습)</th>
            <th scope="col">짝</th>
            <th scope="col">쓰는 방식</th>
            <th scope="col">문짝 폭</th>
            <th scope="col">하중</th>
            <th scope="col">레일 폭</th>
          </tr>
        </thead>
        <tbody>
          {combos.map((c) => (
            <tr key={c.code} className={c.hot ? "hot" : undefined}>
              <th scope="row">
                {c.code}
                {c.hot && <small>많이 쓰는 조합</small>}
              </th>
              <td className="ct-ic">
                <ComboIcon draw={c.draw} />
              </td>
              <td>{c.desc}</td>
              <td>{c.method}</td>
              <td className="ct-tba">상담 시 안내</td>
              <td className="ct-tba">상담 시 안내</td>
              <td className="ct-tba">상담 시 안내</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ent-note">S는 움직이는 짝(슬라이딩), F는 고정 짝입니다. 줄에 마우스를 올리면 도식의 문이 열립니다. 규격 값은 본사 카탈로그 확인 후 채웁니다.</p>
    </div>
  );
}

export function HwLineup() {
  return (
    <ul className="hw">
      {hwLineup.map((h) => (
        <li key={h.name} data-rv>
          <p className="hw-tag">{h.tag}</p>
          <h3>{h.name}</h3>
          <p className="hw-d">{h.desc}</p>
          <ul>
            {h.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

/** OPK 하드웨어 규격 — 하중 · 문 폭 · 유리 두께는 열로, 나머지는 「그 외」 */
export function SpecTable() {
  const main = ["문짝 하중", "문 폭", "유리 두께"];
  return (
    <div className="st-wrap">
      <table className="st">
        <thead>
          <tr>
            <th scope="col">방식</th>
            {main.map((k) => (
              <th key={k} scope="col">
                {k}
              </th>
            ))}
            <th scope="col">그 외</th>
          </tr>
        </thead>
        <tbody>
          {liveMethods.map((m) => {
            const get = (k: string) => m.specs.find(([kk]) => kk === k)?.[1];
            const rest = m.specs.filter(([k]) => !main.includes(k));
            return (
              <tr key={m.slug}>
                <th scope="row">
                  <Link href={`/doors/${m.slug}`}>{m.name}</Link>
                </th>
                {main.map((k) => (
                  <td key={k}>{get(k) ?? <span className="st-tba">상담 시 안내</span>}</td>
                ))}
                <td className="st-rest">{rest.length ? rest.map(([k, v]) => `${k} ${v}`).join(" / ") : "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const BOX_PHOTO = ["/media/generated/ent-sample-hw.webp", "/media/generated/ent-sample-fg.webp", "/media/generated/ent-sample-fg.webp"];
export function SampleBoxes() {
  return (
    <ul className="sbx2">
      {sampleBoxes.map((b, i) => (
        <li key={b.name} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
          <figure className="sbx2-ph">
            <Img src={BOX_PHOTO[i]} />
            <AiBadge className="sbx-image-note" />
          </figure>
          <h3>{b.name}</h3>
          <p>{b.desc}</p>
        </li>
      ))}
      <li className="sbx2-how">
        <p className="ep-l">받는 법</p>
        <p>파트너 문의서의 「샘플 박스 신청」에서 고르세요. 사업자 확인 뒤 보내 드려요.</p>
        <Link href="/enterprise/contact" className="ep-go">
          샘플 박스 신청 <span aria-hidden="true">→</span>
        </Link>
      </li>
    </ul>
  );
}

/* ───── OPK 마스터 ───── */
export function MasterBadge() {
  return (
    <span className="mb" aria-label="OPK Master (가안)">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/opk-logo-dark.png" alt="" />
      <b>Master</b>
    </span>
  );
}

export function MasterWho() {
  const ph = ["/media/generated/ent-master.webp", "/media/generated/care-install.webp"];
  return (
    <ul className="mw">
      {masterInfo.who.map((w, i) => (
        <li key={w.title} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
          <figure>
            <Img src={ph[i]} />
            <AiBadge className="sbx-image-note" />
          </figure>
          <p className="ep-k">{String(i + 1).padStart(2, "0")}</p>
          <h3>{w.title}</h3>
          <p className="mw-d">{w.desc}</p>
          <Link href={contactFor({ type: "시공 기사 (OPK 마스터)", memo: `${w.title}로 관심 등록합니다.` })} className="ep-go">
            {w.title}로 관심 등록 <span aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 가입부터 첫 주문까지 — 번호 원을 잇는 세로 선 + 단계마다 준비할 것. 오른쪽은 받는 것 카드 */
export function MasterBlock() {
  return (
    <div className="msx">
      <ol className="msx-steps">
        {masterInfo.steps.map((s, i) => (
          <li key={s.title} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <i className="msx-n">{i + 1}</i>
            <div>
              <b>{s.title}</b>
              <span>{s.desc}</span>
              <p className="msx-need">
                <small>준비할 것</small>
                {s.need}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <aside className="msx-side" data-rv>
        <p className="msx-side-k">OPK 마스터가 받는 것</p>
        <ul>
          {masterInfo.gets.map((g, i) => (
            <li key={g.k}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              <div>
                <b>{g.k}</b>
                <span>{g.v}</span>
              </div>
            </li>
          ))}
        </ul>
        <Link href={contactFor({ type: "시공 기사 (OPK 마스터)" })} className="ep-cta">
          관심 등록하기
        </Link>
      </aside>
    </div>
  );
}

/** 주문 받는 방식 — 왼쪽: 알림이 오는 휴대폰 화면(2D, 알림이 내려옴) · 오른쪽: 원칙 4 */
export function MasterOrders() {
  return (
    <div className="mox">
      <div className="mox-phone" data-rv aria-hidden="true">
        {/* 11-16: OPK 마스터 앱(opk-consumer 시안) 결 — 옅은 회색 화면 · 흰 둥근 카드 · 주황 단추 · 아래 탭, 시공 기사가 주문을 받는 화면 */}
        <div className="mox-scr mox-app-ui">
          <p className="mox-time">9:41</p>
          <p className="mox-top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/master-app/opk-master-logo.svg" alt="" />
          </p>
          <div className="mox-card mox-new">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mox-ic" src="/media/master-app/quote.png" alt="" />
            <b>새 설치 주문이 도착했어요</b>
            <span>11월 14일(금)까지 수락해 주세요</span>
            <small>서울 송파구 / 거실</small>
            <em className="mox-go">주문 확인하기</em>
          </div>
          <div className="mox-card mox-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/master-app/perfect-sliding.png" alt="" />
            <div>
              <b>3연동 슬라이딩 도어</b>
              <span>폭 2,400 / 높이 2,300 / 실측 완료</span>
            </div>
          </div>
          <div className="mox-card mox-row mox-done">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/master-app/double-sliding.png" alt="" />
            <div>
              <b>경기 성남시 / 2연동</b>
              <span>어제 / 시공 완료</span>
            </div>
          </div>
          <p className="mox-tab">
            <i className="on">홈</i>
            <i>내 주문</i>
            <i>마이</i>
          </p>
        </div>
        <p className="mox-cap mox-cap-out">화면 예시</p>
      </div>
      <ol className="mox-list">
        {masterInfo.orders.map((o, i) => (
          <li key={o.t} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <em>{String(i + 1).padStart(2, "0")}</em>
            <div>
              <b>{o.t}</b>
              <span>{o.d}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** 고객에게 한 약속 4단계 — 가는 선 · 흰 면 · 초록 강조, 단계마다 한 가지 움직임 */
const PROMISE_ICON = [
  <svg key="v" className="evx-ic" viewBox="0 0 200 110" aria-hidden="true">
    {/* 집 현관 · 문 자리 */}
    <path className="f" d="M96 104V30l46-22 46 22v74Z" />
    <path className="m" d="M92 104h100" />
    <rect className="f" x="122" y="44" width="40" height="60" />
    <path className="m" d="M142 44v60" strokeDasharray="2 3" />
    {/* 마스터 · 줄자 */}
    <circle cx="40" cy="30" r="8" />
    <path d="M24 78c0-19 7-32 16-32s16 13 16 32" />
    <path d="M28 104l4-26M52 104l-4-26" />
    <rect className="f" x="54" y="58" width="14" height="12" rx="3" />
    <circle className="m" cx="61" cy="64" r="3" />
    <path className="gs evx-tape" d="M68 64H122" />
    <path className="m" d="M122 58v12M162 58v12" />
    <text className="t tg" x="142" y="40">실측</text>
  </svg>,
  <svg key="r" className="evx-ic" viewBox="0 0 200 110" aria-hidden="true">
    {/* 카메라 프레임 안의 문 + QR */}
    <path d="M52 14h-12v12M148 14h12v12M52 96h-12v-12M148 96h12v-12" />
    <rect className="f" x="76" y="20" width="48" height="76" rx="1" />
    <path className="m" d="M100 20v76" />
    <path d="M118 52v14" strokeWidth="2.2" />
    <g className="qr">
      <rect className="f" x="82" y="28" width="14" height="14" />
      <path d="M84 30h4v4h-4ZM90 30h4v4h-4ZM84 36h4v4h-4Z" />
      <path className="gs" d="M91 37h2M91 40h3" />
    </g>
    <rect className="flash" x="40" y="14" width="120" height="82" />
    {/* 찍힌 사진 */}
    <g className="evx-photos">
      <rect className="f" x="170" y="26" width="24" height="20" rx="2" />
      <rect className="f" x="170" y="50" width="24" height="20" rx="2" />
      <rect className="f" x="170" y="74" width="24" height="20" rx="2" />
      <path className="m" d="M174 42l5-6 4 4 3-3 4 5M174 66l5-6 4 4 3-3 4 5M174 90l5-6 4 4 3-3 4 5" />
    </g>
    <circle className="gf" cx="22" cy="55" r="9" />
    <circle className="f" cx="22" cy="55" r="4" />
  </svg>,
  <svg key="c" className="evx-ic" viewBox="0 0 200 110" aria-hidden="true">
    {/* 휴대폰 체크리스트 */}
    <rect className="phone" x="70" y="2" width="60" height="106" rx="9" />
    <rect className="f" x="75" y="10" width="50" height="90" rx="3" />
    <text className="t" x="100" y="23">설치 확인</text>
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect className="m" x="80" y={30 + i * 15} width="9" height="9" rx="2" />
        <path className={`ck2 ck2-${i}`} d={`M81.5 ${34.5 + i * 15}l2.2 2.2 3.8-4.4`} />
        <path className="m" d={`M93 ${34.5 + i * 15}h${24 - i * 5}`} />
      </g>
    ))}
    <rect className="gf" x="80" y="80" width="40" height="12" rx="6" />
    <text className="t tw" x="100" y="88.5">완료</text>
    {/* 문 · 손가락 */}
    <rect className="f" x="20" y="18" width="34" height="80" rx="1" />
    <path d="M48 50v14" strokeWidth="2.2" />
    <path className="gs" d="M54 58h10" strokeDasharray="2 3" />
    <path className="f" d="M150 92c-4-8-2-20 4-30l2-14c1-4 6-3 6 1v18l10 2c5 1 7 5 6 10l-3 13" />
  </svg>,
  <svg key="a" className="evx-ic" viewBox="0 0 200 110" aria-hidden="true">
    {/* 고객 집 */}
    <path className="f" d="M10 98V52l32-22 32 22v46Z" />
    <rect x="32" y="66" width="20" height="32" />
    <circle className="gf" cx="62" cy="40" r="10" />
    <path className="ck" d="M57 40l3.2 3.2 6-6.4" />
    {/* 연결선 */}
    <path className="gs" d="M78 70C104 40 132 40 150 62" strokeDasharray="3 4" />
    <circle className="gf" r="3.2">
      <animateMotion dur="2.6s" repeatCount="indefinite" path="M150 62C132 40 104 40 78 70" />
    </circle>
    {/* 설치한 마스터 */}
    <circle cx="170" cy="40" r="8" />
    <path d="M154 88c0-19 7-32 16-32s16 13 16 32" />
    <path d="M178 66l10-10m-3-3 6 6" strokeWidth="2" />
    <text className="t tg" x="170" y="104">같은 마스터</text>
  </svg>,
];

export function MasterPromise() {
  return (
    <ol className="mpx">
      {masterInfo.promise.map((p, i) => (
        <li key={p.k} data-rv style={{ ["--d" as string]: `${i * 0.08}s`, ["--pi" as string]: `${i * 0.9}s` }}>
          <div className="mpx-fig">
            {PROMISE_ICON[i]}
            <span className="mpx-step">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <b>{p.k}</b>
          <span>{p.v}</span>
          <p className="mpx-who">{p.who}</p>
        </li>
      ))}
    </ol>
  );
}

export function Safety() {
  return (
    <div className="ip sfy" data-rv>
      <div>
        <p className="ip-k">안전 / 자격 원칙</p>
        <h3>전원 배선 등 전기 공사가 필요한 작업은 요건을 갖춘 업체가 맡습니다</h3>
        <p className="ip-d">리모컨이나 모션 센서 같은 스마트 기능 설치는 전기 공사 자격을 갖춘 업체와 함께합니다.</p>
      </div>
    </div>
  );
}
