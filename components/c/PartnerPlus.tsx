import Link from "next/link";
import Btn from "@/components/r/Btn";
import { consultTerms, contact, entPartners, entProcess } from "@/content/site";

/**
 * 11-17: 엔터프라이즈 › 파트너 — B2B 전문 고객 관점 개편 (계약을 판단하는 조건 · 자격 · 절차 · 이익 구조).
 * PpTypes(5유형) · PpCompare(유형별 조건 비교표) · PpKit(받는 것 + 이미지 원칙) · PpFlow(소비자 상담 → 파트너 연결)
 * · PpPrinciples(상생 원칙 + 기준) · PpCheck(자격 · 심사) · PpSteps(되는 과정) · PpFaq · PpContact. 모양 = app/(site)/partners-plus.css
 * 정해지지 않은 값은 가 데이터로 적고 `// (가) PH-0xx` 주석을 단다 (docs/placeholder-data/registry.md). 화면에 「확인 중」 같은 내부 메모는 쓰지 않는다.
 * 11-19 문구 검수 02: 유형 이름 = PARTNER_TYPES 5가지 (건설 · 설계 합침), 하십시오체 정리.
 */
const ask = (q: Record<string, string>) => `/enterprise/contact?${new URLSearchParams(q)}`;
const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="pp-arr">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);
const Head = ({ k, t, d, id, right }: { k: string; t: React.ReactNode; d?: string; id: string; right?: React.ReactNode }) => (
  <header className="pp-head" data-rv>
    <div>
      <p className="pp-k">{k}</p>
      <h2 id={id}>{t}</h2>
      {d && <p className="pp-d">{d}</p>}
    </div>
    {right}
  </header>
);

/* ① 어떤 파트너이신가요 — 메인과 같은 5유형 */
const G = "/media/generated";
export const PP_TYPES = [
  { key: "brand", en: "Brand Partner", title: "문 브랜드", type: "문 브랜드", who: entPartners[0].who, get: entPartners[0].get, start: entPartners[0].start, img: `${G}/ent-kit.webp` },
  { key: "factory", en: "Door Factory", title: "문 제작 공장", type: "문 제작 공장", who: entPartners[1].who, get: entPartners[1].get, start: entPartners[1].start, img: `${G}/ent-sample-fg.webp` },
  { key: "builder", en: "Builder / Architect", title: "건설 / 설계", type: "건설 / 설계", who: "공동주택과 상업 현장, 설계 / 인테리어 사무소", get: entPartners[2].get, start: entPartners[2].start, img: `${G}/ent-builder.webp` },
  { key: "hardware", en: "Hardware Buyer", title: "하드웨어 구매", type: "하드웨어 구매", who: entPartners[3].who, get: entPartners[3].get, start: entPartners[3].start, img: `${G}/ent-sample-hw.webp` },
  { key: "master", en: "OPK Master", title: "시공 기사", type: "시공 기사 (OPK 마스터)", who: "OPK 문을 시공할 개인 기사 / 시공 업체", get: ["OPK 시공 교육 / 평가", "앱으로 주문 배정 (2027년 상반기 출시 예정)" /* (가) PH-055 */, "A/S까지 같은 기준"], start: "관심 등록 → 사업자 인증 → 교육 / 평가 → 첫 주문", img: `${G}/ent-master.webp` },
];
export function PpTypes() {
  return (
    <section className="pp-sec" aria-labelledby="pp-types-h">
      <Head id="pp-types-h" k="FOR PARTNERS" t="어떤 파트너이신가요?" d="유형마다 받는 것과 시작하는 법을 정리했습니다. 카드 아래 [문 브랜드 문의] 같은 버튼을 누르면 문의서에 그 유형이 미리 선택됩니다." />
      <ol className="pp-types">
        {PP_TYPES.map((p, i) => (
          <li key={p.key} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt="" loading="lazy" />
              <span className="pp-no">{String(i + 1).padStart(2, "0")}</span>
            </figure>
            <div className="pp-type-in">
              <div className="pp-type-top">
                <small>{p.en}</small>
                <a href={`#cmp-${p.key}`} className="pp-cmp-link" aria-label={`${p.title} 조건표 보기`}>
                  조건표
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" />
                  </svg>
                </a>
              </div>
              <h3>{p.title}</h3>
              <p className="pp-who">{p.who}</p>
              {/* 11-17: 받는 것 = 체크 목록 · 시작하는 법 = 번호 단계 (→ 로 나뉜 문장을 쪼갬) */}
              {/* 받는 것 · 시작하는 법을 한 상자에 — 시작하는 법은 가로로 흐르는 한 줄 (› 로 이음) */}
              <div className="pp-blk">
                <p className="pp-lb">받는 것</p>
                <ul className="pp-get">
                  {p.get.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
                <p className="pp-lb pp-lb2">시작하는 법</p>
                <p className="pp-how2">
                  {p.start.split("→").map((x, j) => (
                    <span key={x}>
                      {j > 0 && <i aria-hidden="true">›</i>}
                      {x.trim()}
                    </span>
                  ))}
                </p>
              </div>
              <Link href={ask({ type: p.type })} className="pp-type-cta">
                {p.title} 문의 <Arrow />
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ② 유형별 조건 비교표 — ● 포함 · 「—」 해당 없음. 가 데이터 칸은 PH 주석 */
type Cell = string | { v: string; on?: boolean; tba?: boolean };
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const T = (v: string): Cell => ({ v, tba: true }); // 값이 잠정인 칸 표시용 (지금은 쓰지 않음 — 가 데이터는 docs/placeholder-data)
const Y = (v: string): Cell => ({ v, on: true });
const ROWS: { k: string; note?: string; cells: Cell[] }[] = [
  { k: "공급 형태", cells: ["OPK 시스템 규격 공급 / 자체 브랜드", "골조 / 하드웨어 규격 공급", "현장별 시스템 구성 공급", "레일 / 롤러 / 댐퍼 단품", "OPK 주문 배정 (앱 출시 뒤, 그 전에는 담당자 연결)"] } /* 11-20 최종 검수: 카드 「2027년 상반기 출시 예정」과 맞춤 */,
  { k: "최소 주문", note: "1세트 = 문 1개분" /* (가) PH-069 */, cells: ["연 300세트", "월 50세트", "현장 물량별 협의", "부품 코드별 1박스", "해당 없음"] } /* (가) PH-020 */,
  { k: "가격 기준", cells: ["계약 때 공급가표", "계약 때 공급가표", "현장 물량별 견적", "부품 코드별 단가", "방식별 정액 시공비표" /* (가) PH-021 */] },
  { k: "영업 지역 보호", cells: ["시 / 군 단위, 계약일부터 2년", "시 / 군 단위, 계약일부터 2년", /* (가) PH-022 */ "등록 현장 2년" /* (가) PH-024 */, "—", "활동 지역 배정"] },
  { k: "하자 보증", cells: ["부품 5년", "부품 5년", "부품 5년", "부품 5년", "설치 2년 (분담은 계약 때)"] } /* (가) PH-072 · 11-20 최종 검수: 사이트 전체 「부품 5년 / 설치 2년」과 맞춤 (가) PH-014 */,
  { k: "판매 / 시공 자료", cells: [Y("카탈로그 / 이미지 원본"), Y("조합 규격표 / 가공 가이드"), Y("제안서 / 도면 자료"), Y("부품 코드 / 규격 자료"), Y("시공 가이드 / 영상")] },
  { k: "교육", cells: [Y("제품 / 판매 교육"), Y("가공 / 조립 교육"), Y("현장 시공 지원"), "요청 시", Y("교육 / 평가 필수")] },
  { k: "샘플 박스", cells: [Y("골조 / 유리 / 하드웨어"), Y("골조 / 유리"), Y("골조 / 유리 / 하드웨어"), Y("하드웨어"), "—"] } /* (가) PH-027 — 문 제작 공장 칸에 하드웨어가 빠진 것이 의도인지 코리아 확인 */,
  { k: "쇼룸 전시 지원", cells: ["매장 규모별 협의" /* (가) PH-023 */, "—", "—", "—", "—"] },
  { k: "1:1 전담 담당", cells: [Y("포함"), Y("포함"), Y("포함"), Y("포함"), Y("포함")] },
];
export function PpCompare() {
  return (
    <section className="pp-sec pp-cmp-sec" aria-labelledby="pp-cmp-h">
      <Head id="pp-cmp-h" k="TERMS AT A GLANCE" t="유형별 조건 비교" d="계약 전에 가장 먼저 확인하시는 항목을 나란히 놓았습니다. 최종 조건은 유형과 물량에 맞춰 계약서로 정합니다." />
      <p className="pp-cmp-hint">표를 옆으로 밀면 다섯 유형을 모두 볼 수 있습니다.</p>{/* 11-19 18 #7: 모바일에서만 */}
      <div className="pp-cmp-wrap" data-rv>
        <table className="pp-cmp">
          <thead>
            <tr>
              <th scope="col" className="pp-cmp-corner">
                <span>항목</span>
                <span>유형</span>
              </th>
              {PP_TYPES.map((p, i) => (
                <th key={p.key} scope="col" id={`cmp-${p.key}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt="" loading="lazy" />
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  <b>{p.title}</b>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.k}>
                <th scope="row">
                  {r.k}
                  {r.note && <small>{r.note}</small>}
                </th>
                {r.cells.map((c, i) => {
                  const o = typeof c === "string" ? { v: c } : c;
                  return (
                    <td key={i} className={o.tba ? "tba" : o.on ? "on" : o.v === "—" ? "na" : undefined}>
                      {o.on && <i aria-hidden="true" />}
                      <span>{o.v}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="pp-legend" data-rv>
        <span>
          <i className="on" /> 기본 제공
        </span>
        <span>
          <i className="na" /> 해당 없음
        </span>
      </p>
    </section>
  );
}

/* ③ 받는 것 — 벤토 6칸 (이미지 사용 원칙은 「고품질 이미지」 칸 안에) */
export function PpKit() {
  return (
    <section className="pp-sec" aria-labelledby="pp-kit-h">
      <Head id="pp-kit-h" k="PARTNER KIT" t="파트너가 받는 자료와 교육" d="샘플 박스와 카탈로그는 계약 전에 받을 수 있고, 이미지 원본과 시공 가이드, 교육은 계약한 파트너에게 드립니다. 범위는 유형과 계약에 따라 정합니다. 사진은 AI 연출 이미지입니다." />
      <ul className="pp-kit">
        <li className="a" data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${G}/ent-kit.webp`} alt="" loading="lazy" />
          <div>
            <em>01</em>
            <b>카탈로그</b>
            <span>방식과 디자인, 맞춤 옵션을 담은 판매용 카탈로그입니다.</span>
          </div>
        </li>
        <li className="b" data-rv style={{ ["--d" as string]: ".06s" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/space/living.webp" alt="" loading="lazy" />
          <div>
            <em>02</em>
            <b>이미지 원본</b>
            <span>공간 연출 사진과 부품 근접 사진의 원본입니다.</span>
            <p className="pp-policy">
              <i aria-hidden="true">!</i>계약한 파트너만 쓸 수 있습니다. 사이트 화면을 캡처해 쓰지 마시고 원본을 신청해 주십시오.
              <Link href={ask({ memo: "OPK 이미지 원본을 신청합니다. 계약 업체 이름: " })}>원본 신청 (계약 파트너)</Link>
            </p>
          </div>
        </li>
        <li className="c" data-rv style={{ ["--d" as string]: ".12s" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/partners/pp-training.webp" alt="" loading="lazy" />
          <div>
            <em>03</em>
            <b>교육</b>
            <span>제품, 결합, 조정 교육을 하고 첫 현장에서 함께 시공합니다.</span>
          </div>
        </li>
        <li className="d" data-rv>
          <svg viewBox="0 0 48 48" aria-hidden="true" className="pp-kit-ico">
            <rect x="9" y="6" width="30" height="36" rx="3" />
            <path d="M16 15h16M16 21h16M16 27h10" />
            <circle cx="33" cy="33" r="7" className="g" />
            <path d="m30.5 33 1.8 1.8 3.4-3.6" className="w" />
          </svg>
          <div>
            <em>04</em>
            <b>시공 가이드</b>
            <span>방식별 설치 설명서와 설치 영상을 드립니다.</span>
          </div>
        </li>
        <li className="e" data-rv style={{ ["--d" as string]: ".06s" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${G}/ent-sample-hw.webp`} alt="" loading="lazy" />
          <div>
            <em>05</em>
            <b>샘플 박스</b>
            <span>골조, 유리, 하드웨어 샘플을 박스별로 받습니다. 첫 박스는 무료이고, 두 번째 박스부터 실비를 받습니다.</span>{/* (가) PH-027 */}
          </div>
        </li>
        <li className="f" data-rv style={{ ["--d" as string]: ".12s" }}>
          {/* 11-19: 사람 ↔ 사람 연결(상담 고객 → 지역 파트너) — 두 사람 반신 + 사이 양방향 화살표(초록) */}
          <svg viewBox="0 0 48 48" aria-hidden="true" className="pp-kit-ico">
            <circle cx="11" cy="17" r="4.5" />
            <path d="M3.5 36v-3.5a7.5 7.5 0 0 1 15 0V36" />
            <circle cx="37" cy="17" r="4.5" className="g" />
            <path d="M29.5 36v-3.5a7.5 7.5 0 0 1 15 0V36" className="g" />
            <path d="M19.5 22h9M25.5 19l3 3-3 3M28.5 28h-9M22.5 25l-3 3 3 3" className="g" />
          </svg>
          <div>
            <em>06</em>
            <b>
              소비자 상담 연결 <small className="pp-soon">준비 중</small>
            </b>
            <span>OPK 코리아가 받은 소비자 상담을 지역 파트너에게 넘길 계획입니다. 아래에서 순서를 설명합니다.</span>{/* (가) PH-026 */}
          </div>
        </li>
      </ul>
    </section>
  );
}

/* ④ 소비자 상담 → 파트너 연결 구조 */
// 11-19 02-2: 아직 시작 전인 구조 — 「준비 중」 · 앱 출시 예정으로 (가) PH-026 · PH-055
const FLOW = [
  { k: "소비자 상담", d: "OPK 사이트나 OPK 파주 쇼룸(오픈 준비 중)에서 상담합니다.", ico: "chat" },
  { k: "OPK 코리아", d: "지역과 공간, 원하는 방식을 확인합니다.", ico: "hub" },
  { k: "지역 파트너", d: "가까운 지역 파트너가 견적과 시공을 맡습니다.", ico: "pin", hl: true },
  { k: "OPK MASTER 앱 (2027년 상반기 출시 예정)", d: "진행 상황과 완료 확인, A/S 기록을 남깁니다.", ico: "app" },
];
const FlowIco = ({ n }: { n: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    {n === "chat" && <path d="M6 8h20v13H14l-5 4v-4H6z" />}
    {n === "hub" && (
      <>
        <circle cx="16" cy="16" r="4" />
        <path d="M16 4v6M16 22v6M4 16h6M22 16h6" />
      </>
    )}
    {n === "pin" && (
      <>
        <path d="M16 28s-8-7.2-8-13a8 8 0 0 1 16 0c0 5.8-8 13-8 13z" />
        <circle cx="16" cy="15" r="3" />
      </>
    )}
    {n === "app" && (
      <>
        <rect x="10" y="4" width="12" height="24" rx="2.5" />
        <path d="M14 23h4" />
      </>
    )}
  </svg>
);
export function PpFlow() {
  return (
    <section className="pp-sec pp-flow-sec" aria-labelledby="pp-flow-h">
      <div className="pp-flow-grid">
        <div>
          <Head id="pp-flow-h" k="HOW LEADS FLOW" t="OPK 상담 고객을 지역 파트너에게 넘기는 구조를 준비하고 있습니다" d="OPK 코리아도 사이트에서 소비자 상담을 받고 직접 설치합니다. 다만 파트너가 등록한 고객과 현장에는 따로 제안하지 않습니다. 받은 소비자 상담을 지역 파트너에게 넘기는 구조도 준비하고 있습니다. 소비자 정보는 소비자에게 따로 동의를 받은 뒤에만 넘깁니다." />{/* (가) PH-026 · PH-060 */}
          <figure className="pp-flow-ph" data-rv>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/partners/pp-dealer.webp" alt="지역 파트너 매장에서 문 샘플을 보며 상담하는 모습" loading="lazy" />
            <span className="pp-note">AI 연출 이미지</span>
          </figure>
        </div>
        <ol className="pp-flow" data-rv>
          <i className="pp-flow-line" aria-hidden="true">
            <b />
          </i>
          {FLOW.map((f, i) => (
            <li key={f.k} className={f.hl ? "hl" : undefined}>
              <span className="pp-flow-ico">
                <FlowIco n={f.ico} />
              </span>
              <div>
                <small>STEP {String(i + 1).padStart(2, "0")}</small>
                <b>{f.k}</b>
                <span>{f.d}</span>
              </div>
            </li>
          ))}
          <li className="pp-flow-note">
            {/* (가) PH-026 시작 시기 · 배정 기준 */}
            <b>시작 시기와 배정 기준은 계약 때 안내합니다</b>
            <span>지역과 유형, 응답 속도를 기준으로 배정할 계획입니다.</span>
          </li>
        </ol>
      </div>
    </section>
  );
}

/* ⑤ 상생 원칙 — 선언 + 기준 */
const PRIN = [
  // 11-19 02-8: 보호 = 등록한 고객과 현장, 등록일부터 2년 (가) PH-024 · 등록 방법 (가) PH-071 담당자에게 현장 이름과 주소를 보내 등록
  { t: "등록한 고객에게 직접 제안하지 않습니다", d: "담당자에게 고객이나 현장의 이름과 주소를 보내면 등록됩니다. 등록일부터 2년 동안 OPK 코리아는 그 고객과 현장에 따로 제안하지 않습니다." /* (가) PH-071 */, rule: "등록일부터 2년" /* (가) PH-024 */, ico: "shield" },
  { t: "파트너의 판매 가격을 지킵니다", d: "OPK 코리아의 소비자 상담에서도 파트너 판매 가격을 흔드는 제안을 하지 않습니다.", rule: "권장 소비자가 기준으로 같은 가격 안내", tba: "권장 소비자가표 제공" /* (가) PH-025 */, ico: "tag" },
  { t: "같은 규격과 같은 품질로 공급합니다", d: "파트너 규모와 관계없이 같은 OPK 시스템 규격과 검수 기준으로 공급합니다.", rule: "규모와 관계없이 같은 부품 코드", ico: "check" },
];
/* 11-17 (2): 원칙 그림 (viewBox 300 × 170) — 11-19: 그림자 · 바닥 그림자 · 빛 그라데이션 빼고 평평한 선 그림으로 */
const Defs = () => (
  <defs>
    <linearGradient id="pa-dome" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#6eb92b" stopOpacity=".08" />
      <stop offset="1" stopColor="#6eb92b" stopOpacity=".08" />
    </linearGradient>
    <linearGradient id="pa-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#ffffff" />
    </linearGradient>
    <linearGradient id="pa-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#efefef" />
      <stop offset="1" stopColor="#efefef" />
    </linearGradient>
    <linearGradient id="pa-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e1e1e1" />
      <stop offset="1" stopColor="#e1e1e1" />
    </linearGradient>
    <radialGradient id="pa-wheel" cx=".35" cy=".35" r=".8">
      <stop offset="0" stopColor="#151715" />
      <stop offset="1" stopColor="#151715" />
    </radialGradient>
  </defs>
);
const Man = ({ x, y, g = false }: { x: number; y: number; g?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx="0" cy="0" r="6.5" className={g ? "head g" : "head"} />
    <path d="M-10 40V20c0-6 4.5-10 10-10s10 4 10 10v20" className={g ? "body g" : "body"} />
  </g>
);
const Badge = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="12" className="badge" />
    <path d="m-5 0 3.4 3.4 7-7.2" className="ck w" />
  </g>
);
const PArt = ({ n }: { n: string }) => (
  <svg viewBox="0 0 300 170">
    <Defs />
    {n === "shield" && (
      <>
        <ellipse cx="150" cy="150" rx="140" ry="9" className="gnd" />
        {/* 왼쪽 OPK 건물 */}
        <g>
          <rect x="16" y="70" width="58" height="76" rx="3" fill="url(#pa-wall)" className="ln" />
          <rect x="16" y="62" width="58" height="11" rx="2" className="dk" />
          <text x="45" y="70.5" className="lbl w">OPK</text>
          {[82, 98, 114].map((y) => [24, 40, 56].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" rx="1.5" fill="url(#pa-glass)" className="thin" />))}
          <rect x="37" y="130" width="16" height="16" className="dk" />
        </g>
        {/* 길 · 차단기 */}
        <path d="M78 141h46" className="road" />
        <path d="M82 141h28" className="dash" />
        <rect x="114" y="112" width="5" height="34" rx="1.5" className="dk" />
        <rect x="94" y="110" width="46" height="7" rx="3.5" className="bar" />
        <path d="M100 110v7M110 110v7M120 110v7M130 110v7" className="barl" />
        <circle cx="116.5" cy="113.5" r="4.5" className="stopdot" />
        {/* 보호 돔 */}
        <path d="M146 146c0-58 30-104 74-104s74 46 74 104z" fill="url(#pa-dome)" className="dome" />
        <path d="M156 140c2-42 26-76 60-82" className="shine" />
        {/* 파트너 매장 */}
        <g>
          <rect x="176" y="88" width="98" height="58" rx="3" fill="url(#pa-wall)" className="ln" />
          <path d="M170 88h110l-6-14H176z" className="awn" />
          <path d="M184 74v14M196 74v14M208 74v14M220 74v14M232 74v14M244 74v14M256 74v14M268 74v14" className="awnl" />
          <rect x="186" y="100" width="40" height="32" rx="2" fill="url(#pa-glass)" className="thin" />
          <path d="M199 100v32M212 100v32" className="frame" />
          <rect x="238" y="102" width="26" height="44" rx="2" className="door" />
          <circle cx="258" cy="124" r="1.6" className="knob" />
        </g>
        <Man x={170} y={106} g />
        <Man x={198} y={108} />
        <Badge x={254} y={52} />
      </>
    )}
    {n === "tag" && (
      <>
        <ellipse cx="150" cy="154" rx="120" ry="8" className="gnd" />
        <path d="M150 64v80" className="post" />
        <path d="M122 146h56" className="base" />
        <rect x="46" y="58" width="208" height="7" rx="3.5" className="beam" />
        <path d="M143 58l7-10 7 10z" className="pivot" />
        {/* 자물쇠 */}
        <g transform="translate(150 84)">
          <path d="M-7 0v-6a7 7 0 0 1 14 0v6" className="shackle" />
          <rect x="-11" y="0" width="22" height="18" rx="4" className="lockb" />
          <circle cx="0" cy="7.5" r="2.4" className="keyh" />
          <path d="M0 9v4.5" className="keyl" />
        </g>
        {/* 같은 높이의 두 가격표 */}
        {[
          { x: 82, t: "OPK 상담" },
          { x: 218, t: "파트너" },
        ].map((g) => (
          <g key={g.t}>
            <path d={`M${g.x} 65v14`} className="string" />
            <g transform={`translate(${g.x} 79)`}>
              <path d="M-38 12-26 0h64v60h-64l-12-12z" className="tag" />
              <circle cx="-26" cy="10" r="3" className="hole" />
              <text x="6" y="19" className="lbl">{g.t}</text>
              <rect x="-18" y="28" width="48" height="5" rx="2.5" className="soft" />
              <rect x="-18" y="40" width="36" height="8" rx="4" className="price" />
            </g>
          </g>
        ))}
        <g transform="translate(150 124)">
          <circle r="12" className="eqbg" />
          <path d="M-5 -2.5h10M-5 2.5h10" className="eq" />
        </g>
      </>
    )}
    {n === "check" && (
      <>
        <ellipse cx="150" cy="154" rx="132" ry="8" className="gnd" />
        {/* 롤러 부품 */}
        <g transform="translate(150 34)">
          <rect x="-34" y="-12" width="68" height="16" rx="3" fill="url(#pa-metal)" className="ln" />
          <path d="M-26 -4h52" className="thin" />
          <rect x="-6" y="4" width="12" height="9" fill="url(#pa-metal)" className="ln" />
          <circle cx="-19" cy="20" r="11" fill="url(#pa-wheel)" />
          <circle cx="19" cy="20" r="11" fill="url(#pa-wheel)" />
          <circle cx="-19" cy="20" r="4.5" className="hubr" />
          <circle cx="19" cy="20" r="4.5" className="hubr" />
          <circle cx="-19" cy="20" r="1.6" className="hubc" />
          <circle cx="19" cy="20" r="1.6" className="hubc" />
        </g>
        {/* 측정 자 */}
        <g transform="translate(108 70)">
          <rect width="84" height="11" rx="2" className="ruler" />
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} d={`M${4 + i * 5.4} 0v${i % 5 === 0 ? 6.5 : 3.5}`} className="tick" />
          ))}
        </g>
        <path d="M118 86 78 104M182 86l42 18" className="dash" />
        {/* 작은 파트너 · 큰 파트너 */}
        <g>
          <rect x="44" y="104" width="62" height="44" rx="3" fill="url(#pa-wall)" className="ln" />
          <rect x="54" y="113" width="20" height="35" rx="1.5" fill="url(#pa-glass)" className="thin" />
          <rect x="52" y="108" width="26" height="4" rx="1" fill="url(#pa-metal)" className="thin" />
        </g>
        <g>
          <rect x="172" y="96" width="100" height="52" rx="3" fill="url(#pa-wall)" className="ln" />
          <rect x="182" y="106" width="24" height="42" rx="1.5" fill="url(#pa-glass)" className="thin" />
          <rect x="210" y="106" width="24" height="42" rx="1.5" fill="url(#pa-glass)" className="thin" />
          <rect x="238" y="106" width="24" height="42" rx="1.5" fill="url(#pa-glass)" className="thin" />
          <rect x="180" y="100" width="84" height="4" rx="1" fill="url(#pa-metal)" className="thin" />
        </g>
        <Badge x={106} y={102} />
        <Badge x={272} y={94} />
      </>
    )}
  </svg>
);
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const PIco = ({ n }: { n: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    {n === "shield" && (
      <>
        <path d="M16 4l10 4v7c0 6.5-4.3 11-10 13-5.7-2-10-6.5-10-13V8z" />
        <path d="m11.5 16 3.2 3.2 6-6.4" className="w" />
      </>
    )}
    {n === "tag" && (
      <>
        <path d="M5 16.5 16.5 5H27v10.5L15.5 27z" />
        <circle cx="21.5" cy="10.5" r="2" className="w" />
      </>
    )}
    {n === "check" && (
      <>
        <rect x="5" y="5" width="22" height="22" rx="5" />
        <path d="m10.5 16 3.6 3.6 7.4-7.6" className="w" />
      </>
    )}
  </svg>
);
/** 11-20: 3D 그림 위 이름표 — 위치(%)는 렌더 스크립트가 내보낸 _workspace/drafts/pp-prin-3d/prin-N-labels.json 값 (그림을 다시 만들면 함께 바꿈).
 *  글자를 그림에 굽지 않아 번역(en / zh) · 수정이 쉬움. g = 파트너 쪽(진초록) */
const PRIN_LABELS: { t: string; x: number; y: number; at: "above" | "below"; g?: boolean }[][] = [
  [{ t: "고객 등록", x: 31.6, y: 29.2, at: "above" }, { t: "2년 보호", x: 77.1, y: 31.4, at: "above", g: true }],
  [{ t: "OPK 상담", x: 21.0, y: 54.9, at: "below" }, { t: "파트너", x: 79.0, y: 54.9, at: "below", g: true }],
  [{ t: "작은 현장", x: 26.3, y: 68.6, at: "below" }, { t: "큰 현장", x: 73.7, y: 68.6, at: "below" }, { t: "같은 부품 코드", x: 50.0, y: 42.5, at: "above", g: true }],
];
export function PpPrinciples() {
  return (
    <section className="pp-sec" aria-labelledby="pp-prin-h">
      <Head id="pp-prin-h" k="OUR PROMISE" t="파트너 영업을 지키는 세 가지 기준" d="원칙마다 OPK 코리아가 지키는 기준값을 함께 적었습니다." />
      <ol className="pp-prin">
        {PRIN.map((p, i) => (
          <li key={p.t} data-rv style={{ ["--d" as string]: `${i * 0.07}s` }}>
            {/* 11-17: 원칙마다 내용을 바로 보여 주는 그림 (선 + 초록 강조)
                11-19: 2D 선 그림 → Blender 3D 렌더 시안(_workspace/drafts/pp-prin-3d, 투명 배경) — 다솜님 확인 전 로컬 시안. 되돌리려면 <PArt n={p.ico} /> */}
            <figure className="pp-prin-art pp-prin-3d" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {/* ?v= — 그림을 다시 만들면 올림 (같은 파일 이름이라 브라우저가 옛 그림을 보여 줌) */}
              <img src={`/media/partners/pp-prin-${i + 1}.webp?v=1120c`} alt="" width={1200} height={800} loading="lazy" />
              {PRIN_LABELS[i]?.map((l) => (
                <span key={l.t} className={`pp-prin-lb ${l.at}${l.g ? " g" : ""}`} style={{ left: `${l.x}%`, top: `${l.y}%` }}>
                  {l.t}
                </span>
              ))}
              {false && <PArt n={p.ico} />}
              <em>{String(i + 1).padStart(2, "0")}</em>
            </figure>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
            <dl>
              <dt>지키는 기준</dt>
              <dd>
                {p.rule}
                {p.tba && <small>{p.tba}</small>}
              </dd>
            </dl>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ⑥ 자격 · 심사 기준 */
const CHECK = [
  { k: "사업자 등록", d: "사업자등록증 또는 소속 업체 승인", need: true },
  { k: "활동 지역", d: "주로 영업하거나 시공하는 시, 군, 구", need: true },
  { k: "생산 / 시공 역량", d: "공장 설비, 시공 인력 / 경력 등 유형에 맞는 역량", need: true },
  { k: "교육 참여", d: "제품 교육과 시공 교육 참석 (시공 기사는 평가 포함, 하드웨어 구매는 선택)", need: true },
  { k: "전시 / 상담 공간", d: "문 브랜드는 매장이나 쇼룸이 있으면 전시 지원을 함께 협의", need: false } /* (가) PH-023 */,
];
export function PpCheck() {
  return (
    <section className="pp-sec" aria-labelledby="pp-check-h">
      <div className="pp-check">
        <figure data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/ent2/ent-meeting.webp" alt="도면과 하드웨어 샘플을 놓고 진행하는 파트너 미팅" loading="lazy" />
          <figcaption>
            <b>회신: {consultTerms.reply.replace(/에$/, "")}</b>{/* (가) PH-012 — consultTerms.reply 한 곳에서 읽음 */}
            <span>문의를 받은 날부터 담당자가 연락드립니다</span>
          </figcaption>
          <span className="pp-note">AI 연출 이미지</span>
        </figure>
        <div>
          <Head id="pp-check-h" k="WHO CAN JOIN" t="이런 기준으로 함께합니다" d="파트너가 되기 전에 OPK 코리아가 확인하는 것들입니다. 하나가 부족해도 먼저 문의해 주십시오. 담당자가 맞는 방법을 찾아 드립니다." />
          <ul className="pp-checks" data-rv>
            {CHECK.map((c) => (
              <li key={c.k}>
                <i aria-hidden="true" />
                <div>
                  <b>{c.k}</b>
                  <span>{c.d}</span>
                </div>
                <em className={c.need ? "need" : undefined}>{c.need ? "필수" : "선택"}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ⑦ 파트너가 되는 과정 */
export function PpSteps() {
  return (
    <section className="pp-sec" aria-labelledby="pp-steps-h">
      <Head
        id="pp-steps-h"
        k="HOW TO START"
        t="문의부터 첫 납품까지, 다섯 단계"
        d="계약하면 1:1 전담 담당자 한 사람이 납품과 시공 교육까지 맡습니다. 시공 기사는 OPK 마스터 안내의 네 단계를 따릅니다."
        right={
          // 11-25 버튼 통일: 한 칸 채움 버튼 → 표준 두 칸 버튼(A, 채움) — 같은 페이지의 다른 행동 버튼과 같은 모양
          <Btn href="/enterprise/contact" look="fill">
            파트너 문의
          </Btn>
        }
      />
      <ol className="pp-steps">
        {entProcess.map((s, i) => (
          <li key={s.title} data-rv style={{ ["--d" as string]: `${i * 0.07}s` }}>
            <span className="pp-dot" aria-hidden="true">
              {i + 1}
            </span>
            <b>{s.title}</b>
            <p>{s.desc}</p>
            <dl>
              <div>
                <dt>걸리는 시간</dt>
                <dd>{s.when}</dd>
              </div>
              <div>
                <dt>받는 것</dt>
                <dd>{s.get}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ⑧ 자주 묻는 질문 — 정해지지 않은 정책은 가 데이터 + PH 주석 */
const FAQ = [
  { q: "지금 쓰는 다른 하드웨어와 같이 써도 되나요?", a: "같이 쓰셔도 됩니다. 다만 OPK 이름과 이미지는 OPK 시스템을 쓴 제품에만 쓸 수 있고, 범위는 계약 때 정합니다." },
  // (가) PH-022 지역 보호 기간 · PH-070 같은 시 · 군에 같은 유형 파트너를 새로 두지 않음 · PH-024 등록 고객 · 현장 2년
  { q: "지역 독점권이 있나요?", a: "시나 군 단위로 계약일부터 2년 동안 영업 지역을 보호합니다. 그 기간에는 같은 시나 군에 같은 유형의 파트너를 새로 두지 않습니다. 파트너가 등록한 고객과 현장에는 등록일부터 2년 동안 OPK 코리아가 따로 제안하지 않습니다." },
  // (가) PH-020 · PH-034 하드웨어 최소 주문 「부품 코드별 1박스」로 합침
  { q: "최소 주문량이 있나요?", a: "문 브랜드는 연 300세트, 문 제작 공장은 월 50세트, 하드웨어 구매는 부품 코드별 1박스부터입니다. 건설 현장은 물량에 따라 정합니다. 먼저 샘플 박스로 품질을 확인하신 뒤 수량을 상담해 드립니다." },
  { q: "공급가표는 언제 받을 수 있나요?", a: "계약 전에는 도면과 물량에 맞춘 견적서를 드립니다. 도면을 받고 약 3일 걸립니다. 유형별 공급가표는 계약 단계에서 드립니다." } /* (가) PH-067 */,
  // (가) PH-072 파트너 공급품 하자 보증 부품 5년 · PH-086 시공 하자 분담 · PH-055 앱 출시
  { q: "설치 후 A/S는 누가 책임지나요?", a: "제품 하자는 OPK 코리아가 맡습니다. 고객에게는 설치한 날부터 부품 5년, 설치 2년을 보증합니다. 시공 하자를 어떻게 나눌지는 계약 때 정합니다. 앱이 나오면(2027년 상반기 출시 예정) 기록을 OPK MASTER 앱에 남깁니다." },
  { q: "파트너 소개서를 받을 수 있나요?", a: "준비하고 있습니다. 파트너 문의서의 문의 내용에 ‘소개서 요청’이라고 적어 주시면 준비되는 대로 먼저 보내 드립니다." },
];
export function PpFaq() {
  return (
    <section className="pp-sec" aria-labelledby="pp-faq-h">
      <div className="pp-faq-grid">
        <Head id="pp-faq-h" k="FAQ" t="파트너가 자주 묻는 질문" d="여기에 없는 질문은 파트너 문의서의 문의 내용에 적어 주십시오." />
        <div className="pp-faq">
          {FAQ.map((f, i) => (
            <details key={f.q} data-rv style={{ ["--d" as string]: `${i * 0.04}s` }}>
              <summary>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <span>{f.q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ⑨ 파트너 문의 카드 */
export function PpContact() {
  const kr = [contact.phone && `전화 ${contact.phone}`, contact.email].filter(Boolean).join(" / ");
  return (
    <section className="pp-sec pp-contact" aria-labelledby="pp-contact-h">
      <div className="pp-contact-card" data-rv>
        <div>
          <p className="pp-k">PARTNERSHIP</p>
          <h2 id="pp-contact-h">
            OPK 파트너가,
            <br />
            되어 주세요
          </h2>
          <p className="pp-d">업체 유형과 규모, 필요한 자료를 남기면 담당자가 맞춰 안내합니다.</p>
          <div className="pp-contact-acts">
            <Link href="/enterprise/contact" className="pp-btn light">
              파트너 문의 <Arrow />
            </Link>
            <Link href={ask({ memo: "파트너 소개서를 요청합니다." })} className="pp-btn ghost">
              소개서 요청
            </Link>
            <Link href="/enterprise/resources" className="pp-btn ghost">
              자료실
            </Link>
          </div>
        </div>
        <dl className="pp-contact-info">
          <div>
            <dt>회신</dt>
            <dd>{consultTerms.reply}</dd>
          </div>
          <div>
            <dt>작성</dt>
            <dd>약 3분 / 가입 없이</dd>
          </div>
          <div>
            <dt>OPK 코리아</dt>
            <dd>{kr || "문의서를 남기면 담당자가 직접 연락드립니다" /* (가) PH-004 */}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
