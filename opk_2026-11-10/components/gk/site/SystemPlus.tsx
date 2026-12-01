"use client";

import Dropdown from "@/components/g/Dropdown"; // 11-19: 유리 두께 고르기 — 공통 드롭다운
import Link from "next/link";
import { useEffect, useMemo, useState , useRef } from "react";
import { combos, consultTerms, hwLineup, partOptions, sampleBoxes } from "@/content/gk/site";
import { MOTION } from "@/content/gk/motion";
import { ComboIcon } from "@/components/gk/site/EntSections";
import Calc3D from "@/components/gk/site/Calc3D";
import { AiBadge, Badge } from "@/design-system/custom"; // 11-26: 사진 배지 / 꼬리표 = 디자인 시스템 부품

/**
 * 11-17: 엔터프라이즈 › 시스템 & 하드웨어 — B2B 관점 개편. 기본 모양은 파트너 페이지와 같은 pp- 체계(partners-plus.css),
 * 시스템 전용은 sy- (system-plus.css).
 * SyNav(고정 탭) · SyParts(3D 분해도) · SyOptions(부품 선택지) · SyCombo(조합 표 + 3D 동작) · SyCalc(치수 계산기)
 * · SyInstall(설치 조건 도식) · SySeries(시리즈 · 카탈로그) · SyHardware(하드웨어 + 공급 조건) · SyCare(유지 · 교체 부품)
 * · SySample(샘플 박스) · SyContact. 값 출처: OPK 2025 카탈로그 · OPK Europe 제품 페이지 (content/site.ts methods.specs).
 * 「확인 중」 = 본사 확정 전 (가). 계산기는 참고용 — 겹침 · 무게 계수는 화면에 적어 둔 가정값.
 */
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
const ask = (q: Record<string, string>) => `/enterprise/contact?${new URLSearchParams(q)}`;

/* ── 고정 탭 (지금 보는 구간 표시) ── */
const NAV = [
  ["parts", "구성도"], // 11-19 dasom-v2: 다솜 탭 이름과 같게
  ["options", "부품 선택지"],
  ["combo", "조합 표"],
  ["calc", "치수 계산"],
  ["install", "설치 조건"],
  ["specs", "대표 시스템"],
  ["hardware", "하드웨어 / 공급"],
  ["care", "유지 / 교체"],
  ["sample", "샘플"],
] as const;
export function SyNav() {
  const [on, setOn] = useState<string>("parts");
  useEffect(() => {
    const els = NAV.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  // 11-23 QA enterprise-system #1: 휴대폰 가로 넘김 탭에서 지금 구간(예: 08)이 화면 밖에 있던 것 → 탭 줄 안에서만 가운데로
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ol = navRef.current?.querySelector("ol");
    const a = ol?.querySelector<HTMLElement>("a.on");
    if (!ol || !a || ol.scrollWidth <= ol.clientWidth) return;
    const u = ol.getBoundingClientRect(), r = a.getBoundingClientRect();
    ol.scrollTo({ left: ol.scrollLeft + r.left - u.left - (u.width - r.width) / 2, behavior: "smooth" });
  }, [on]);
  return (
    <nav ref={navRef} className="sy-nav" aria-label="이 페이지 구간">
      <ol>
        {NAV.map(([id, t], i) => (
          <li key={id}>
            <a href={`#${id}`} className={on === id ? "on" : undefined} aria-current={on === id ? "location" : undefined}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              {t}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ── ① 문 하나 = 네 부품 — 3D 분해도 (부품에 올리면 그 부품만 또렷) ── */
const V3 = "/media/brand/v3";
const PARTS = [
  // (가) PH-078 부품 선택지 공급 목록 (골조 · 유리 · 손잡이)
  { k: "frame", n: "골조", en: "FRAME", d: "알루미늄 프로파일로 문짝을 만듭니다. 마감 8색 중에서 고릅니다.", spec: "분체도장 / 아노다이징" },
  { k: "glass", n: "유리", en: "GLASS", d: "8~11mm 유리입니다. 투명, 샤틴, 브론즈, 모루, 플루트 중에서 고릅니다.", spec: "8~11mm" },
  { k: "hw", n: "하드웨어", en: "HARDWARE", d: "레일과 롤러, 댐핑 장치, 연동 장치가 문의 움직임을 만듭니다.", spec: "양방향 댐핑 / 연동 (방식별)" },
  { k: "handle", n: "손잡이", en: "HANDLE", d: "매립, 바, 손잡이 없음 중에서 고릅니다.", spec: "3가지" },
];
// 11-17 (2): 그림 위 번호 핀 · 가만히 있으면 부품을 차례로 보여 줌 · 고른 부품 이름표
const PIN: Record<string, [number, number]> = { hw: [50, 9], glass: [30, 44], frame: [62, 30], handle: [82, 57] };
export function SyParts() {
  const [hot, setHot] = useState<string | null>(null);
  const [auto, setAuto] = useState<string | null>(null);
  const [open, setOpen] = useState(true);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (touched) return;
    let i = 0;
    const t = window.setInterval(() => {
      setAuto(PARTS[i % PARTS.length].k);
      i++;
    }, 2600);
    return () => window.clearInterval(t);
  }, [touched]);
  const cur = hot ?? (touched ? null : auto);
  const pick = (k: string | null) => {
    setTouched(true);
    setHot(k);
    if (k) setOpen(true);
  };
  const part = PARTS.find((p) => p.k === cur);
  return (
    <section id="parts" className="pp-sec sy-anchor" aria-labelledby="sy-parts-h">
      <div className="sy-parts">
        {/* 등장 효과(data-rv → .in)는 바깥 상자에 — 안쪽 figure 클래스는 React 가 상태로 다시 쓰므로 .in 이 지워졌던 문제 */}
        <div data-rv>
          <figure className={`sy-xray${cur ? " focus" : ""}${open ? "" : " shut"}`} onMouseLeave={() => setHot(null)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${V3}/assembled.webp`} alt="" className="sy-asm" />
            {PARTS.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.k} src={`${V3}/x-${p.k}.webp`} alt="" className={`sy-layer${cur === p.k ? " on" : ""}`} />
            ))}
            {open &&
              PARTS.map((p, i) => (
                <button key={p.k} type="button" className={`sy-pin${cur === p.k ? " on" : ""}`} style={{ left: `${PIN[p.k][0]}%`, top: `${PIN[p.k][1]}%` }} onMouseEnter={() => pick(p.k)} onFocus={() => pick(p.k)} onClick={() => pick(p.k)} aria-label={`${String(i + 1).padStart(2, "0")} ${p.n} 보기`}>
                  {String(i + 1).padStart(2, "0")}
                  <span>{p.n}</span>
                </button>
              ))}
            <div className="sy-xray-tg" role="group" aria-label="분해도 보기 방식">
              <button type="button" className={open ? "on" : undefined} onClick={() => { setTouched(true); setOpen(true); }}>
                분해
              </button>
              <button type="button" className={!open ? "on" : undefined} onClick={() => { setTouched(true); setHot(null); setOpen(false); }}>
                조립
              </button>
            </div>
            <figcaption className={part ? "on" : undefined}>
              {part ? (
                <>
                  <em>{part.en}</em>
                  <b>{part.n}</b>
                  <span>{part.spec}</span>
                </>
              ) : (
                <span>3D 렌더 / 엇갈림 도어 한 짝 기준</span>
              )}
            </figcaption>
          </figure>
        </div>
        <div>
          <Head id="sy-parts-h" k="FOUR PARTS" t="부품 구성" d="골조, 유리, 하드웨어, 손잡이를 한 번에 발주합니다. 네 부품은 서로 맞춰 설계해 현장에서 따로 맞추지 않습니다. 번호를 누르면 그 부품만 표시합니다." />
          <ol className="sy-parts-list" onMouseLeave={() => setHot(null)}>
            {PARTS.map((p, i) => (
              <li key={p.k} className={cur === p.k ? "on" : undefined} onMouseEnter={() => pick(p.k)} onFocus={() => pick(p.k)} onClick={() => pick(p.k)} tabIndex={0}>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <div>
                  <small>{p.en}</small>
                  <b>{p.n}</b>
                  <span>{p.d}</span>
                </div>
                <i>{p.spec}</i>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ── ② 부품 선택지 ── */
const GLASS_IMG: Record<string, string> = { 투명: "/media/detail/glass-clear.webp", 브론즈: "/media/detail/glass-bronze.webp", 샤틴: "/media/detail/glass-satin.webp", 모루: "/media/detail/glass-art.webp", 플루트: "/media/detail/glass-flute.webp" };
const HANDLE_IMG = ["/media/detail/handle-recessed.webp", "/media/detail/handle-bar.webp", "/media/detail/handle-none.webp"];
export function SyOptions() {
  return (
    <section id="options" className="pp-sec sy-anchor" aria-labelledby="sy-opt-h">
      <Head id="sy-opt-h" k="PART OPTIONS" t="부품 선택지" d="고를 수 있는 골조 마감, 유리, 손잡이입니다. 유리의 비침은 OPK 기준 5단계이고, 5가 투명입니다. 실물은 샘플 박스로 확인할 수 있습니다." /* (가) PH-078 */ />
      <div className="sy-opt sy-opt2">
        <div className="sy-opt-blk sy-ob-frame" data-rv>
          <p className="sy-opt-k">
            <em>02</em>골조 마감 <span>{partOptions.frame.reduce((a, g) => a + g.items.length, 0)}색</span>
          </p>
          <div className="sy-fin">
            {partOptions.frame.map((g) => (
              <div key={g.group}>
                <b>{g.group}</b>
                <small>{g.note}</small>
                <ul>
                  {g.items.map((it) => (
                    <li key={it.n}>
                      <i style={{ ["--c" as string]: it.c }} />
                      <span>{it.n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="sy-opt-blk sy-ob-glass" data-rv style={{ ["--d" as string]: ".06s" }}>
          <p className="sy-opt-k">
            <em>01</em>유리 <span>8~11mm / {partOptions.glass.length}종</span>
          </p>
          <ul className="sy-glass">
            {partOptions.glass.map((g) => (
              <li key={g.n}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={GLASS_IMG[g.n] ?? GLASS_IMG["투명"]} alt="" loading="lazy" />
                <b>{g.n}</b>
                <span className="sy-meter" aria-label={`비치는 정도 5단계 중 ${g.v}`}>
                  <small>비침</small>
                  {Array.from({ length: 5 }, (_, i) => (
                    <i key={i} className={i < g.v ? "on" : undefined} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="sy-opt-blk sy-ob-handle" data-rv style={{ ["--d" as string]: ".12s" }}>
          <p className="sy-opt-k">
            <em>03</em>손잡이 <span>{partOptions.handle.length}가지</span>
          </p>
          <ul className="sy-handle">
            {partOptions.handle.map((h, i) => (
              <li key={h.n}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={HANDLE_IMG[i]} alt="" loading="lazy" />
                <b>{h.n}</b>
                <span>{h.v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── ③ 조합 표 — 같은 페이지 하드웨어 규격(methods.specs)으로 채움 · 올리면 3D 동작 ── */
// 11-17 (2): slug = 짝 수 · 방식이 정확히 같은 3D 영상만. 3S 영상(3연동)을 4S~6S · 2S1F 에 쓰지 않음 → 그 조합은 움직이는 평면 도식
const CSPEC: Record<string, { slug: string; load: string; width: string; h: string; rail: string; glass: string }> = {
  // 11-19 19 #13: 최대 높이 칸 (가) PH-075 · PH-076
  // 폭 · 높이 = 시스템 한계 (OPK 코리아 제작 범위는 B2C 방식 안내 size). B2B 방식별 최대 높이 (가) PH-076
  "1S": { slug: "hidden-hanger", load: "고스트 60kg 이하, 포켓 80kg 이하", width: "600mm 이상 (포켓 630mm)", h: "고스트 2,600mm, 포켓 2,400mm", rail: "고스트: 천장 홈 폭 18mm / 포켓: 벽 속 설치", glass: "8~11mm" },
  "2S": { slug: "two-panel-sliding", load: "80kg 이하", width: "600mm 이상", h: "2,700mm", rail: "상부 2연, 폭 100mm", glass: "8~11mm" }, // (가) PH-031
  "3S": { slug: "perfect-sliding", load: "80kg 이하" /* (가) PH-030 */, width: "600mm 이상", h: "2,700mm", rail: "상부 3연, 폭 150mm", glass: "8~11mm" },
  "2S1F": { slug: "perfect-2s1f", load: "80kg 이하" /* (가) PH-030 */, width: "600mm 이상", h: "2,700mm", rail: "상부 3연, 폭 150mm", glass: "8~11mm" },
  "4S": { slug: "perfect-4", load: "80kg 이하" /* (가) PH-030 */, width: "600mm 이상", h: "2,700mm", rail: "상부 4연, 폭 200mm" /* (가) PH-031 */, glass: "8~11mm" },
  // 5S · 6S = 연동 세트 2개 조합 (세트당 최대 4짝) (가) PH-073
  "5S": { slug: "perfect-5", load: "80kg 이하" /* (가) PH-030 */, width: "600mm 이상", h: "2,700mm", rail: "상부 5연, 폭 250mm" /* (가) PH-031 */, glass: "8~11mm" },
  "6S": { slug: "perfect-6", load: "80kg 이하" /* (가) PH-030 */, width: "600mm 이상", h: "2,700mm", rail: "상부 6연, 폭 300mm" /* (가) PH-031 */, glass: "8~11mm" },
  "양개 2짝": { slug: "bi-parting-sliding", load: "80kg 이하", width: "600mm 이상", h: "2,700mm", rail: "상부 1연, 폭 50mm" /* (가) PH-031 */, glass: "8~11mm" },
  "폴딩 N짝": { slug: "folding", load: "40kg 이하", width: "문짝 400~800mm", h: "2,600mm" /* (가) PH-047 폴딩 최대 높이 보수값 */, rail: "상부 레일 + 바닥 가이드", glass: "8~11mm" },
  "피벗 1짝": { slug: "pivot", load: "80kg 이하", width: "600~1,600mm", h: "3,000mm", rail: "—", glass: "8~11mm" },
  "여닫이 1짝": { slug: "swing", load: "80kg 이하", width: "300mm 이상", h: "2,400mm", rail: "문틀 설치", glass: "8~11mm" },
};
const Val = ({ v }: { v: string }) => (v === "—" ? <span className="sy-na">—</span> : <>{v}</>);
/* 조합 코드 → 정면 도면 값 (개구부 2,400 × 2,400 · 10mm 기준) */
function comboR(code: string): CalcR {
  const W = 2400;
  const fixed = code.includes("F");
  const n = fixed ? Number(code[0]) + 1 : Number(code[0]) || 2;
  const panel = (W + OVERLAP * (n - 1)) / n;
  return { n, type: "stack", panel: Math.round(panel), left: 0, right: fixed ? panel * (n - 2) / (n - 1) : panel, rail: Math.round(W + panel + 100) };
}
function AutoElev({ code }: { code: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
    const t = window.setInterval(() => setOpen((v) => !v), 2400);
    return () => window.clearInterval(t);
  }, [code]);
  const r = comboR(code);
  return (
    <div className="sy-motion-elev">
      <ElevPlan W={2400} H={2400} t={10} r={r} open={open} />
      <p>
        정면 도식 <span>개구부 2,400 × 2,400mm 기준</span>
      </p>
    </div>
  );
}

export function SyCombo() {
  const [hot, setHot] = useState(combos.find((c) => c.hot)?.code ?? combos[0].code);
  // 11-26: 줄을 누르면 그 줄로 고정 — 그 뒤엔 다른 줄에 마우스를 올려도 오른쪽 카드가 바뀌지 않음(다른 줄을 누르면 그 줄로)
  const [locked, setLocked] = useState(false);
  const slug = CSPEC[hot]?.slug;
  const mo = slug ? MOTION[slug] : null;
  return (
    <section id="combo" className="pp-sec sy-anchor" aria-labelledby="sy-combo-h">
      <Head
        id="sy-combo-h"
        k="COMBINATIONS"
        t="레일 / 문짝 조합 표"
        d="S는 움직이는 짝, F는 고정 짝입니다. 발주와 견적 때 이 코드로 말씀하시면 됩니다. 줄을 누르면 그 조합의 규격과 다음 단계(치수 계산 또는 규격 검토 요청)를 보여 드립니다. 넓은 화면에서는 움직임도 함께 보입니다."
        right={
          <Link href={ask({ memo: "레일 / 문짝 조합 규격표와 단면 도면을 요청합니다." })} className="pp-btn">
            규격표 / 도면 요청 <Arrow />
          </Link>
        }
      />
      <div className="sy-combo">
        <div className="sy-ct-wrap" data-rv>
          <table className="sy-ct">
            <thead>
              <tr>
                <th scope="col">코드</th>
                <th scope="col">위에서 본 모습</th>
                <th scope="col">쓰는 방식</th>
                <th scope="col">문짝 하중</th>
                <th scope="col">문짝 폭</th>
                <th scope="col">최대 높이</th>
                <th scope="col">레일 폭 / 설치</th>
              </tr>
            </thead>
            <tbody>
              {combos.map((c) => {
                const s = CSPEC[c.code];
                return (
                  <tr key={c.code} className={hot === c.code ? "on" : undefined} onMouseEnter={() => { if (!locked) setHot(c.code); }} onClick={() => { setHot(c.code); setLocked(true); }} tabIndex={0} aria-selected={hot === c.code} onFocus={() => setHot(c.code)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setHot(c.code); setLocked(true); } }} /* 11-23 QA enterprise-system #2: 키보드로도 줄 고르기 */>
                    <th scope="row">
                      <b>{c.code}</b>
                      {c.hot && <small>많이 쓰는 조합</small>}
                    </th>
                    <td className="sy-ic">
                      <ComboIcon draw={c.draw} />
                    </td>
                    <td className="sy-mtd">
                      <span className="sy-m">{c.method}</span>
                      <small>{c.desc}</small>
                    </td>
                    <td className="sy-kv" data-k="문짝 하중">
                      <Val v={s?.load ?? "—"} />
                    </td>
                    <td className="sy-kv" data-k="문짝 폭">
                      <Val v={s?.width ?? "—"} />
                    </td>
                    <td className="sy-kv" data-k="최대 높이">
                      <Val v={s?.h ?? "—"} />
                    </td>
                    <td className="sy-kv" data-k="레일 폭 / 설치">
                      <Val v={s?.rail ?? "—"} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <aside className="sy-motion" data-rv>
          <div className="sy-motion-in">
            <p className="sy-motion-k">
              <em>{hot}</em> {combos.find((c) => c.code === hot)?.desc}
              <small>{combos.find((c) => c.code === hot)?.method}</small>
            </p>
            <div className={`sy-motion-v${mo ? "" : " plan"}`}>
              {mo ? (
                <video key={mo.src} src={mo.src} poster={mo.poster} muted playsInline autoPlay loop preload="metadata" aria-label={`${hot} 조합 움직임 영상`} />
              ) : (
                <AutoElev code={hot} />
              )}
            </div>
            <dl>
              <div>
                <dt>문짝 하중</dt>
                <dd>
                  <Val v={CSPEC[hot]?.load ?? "—"} />
                </dd>
              </div>
              <div>
                <dt>유리 두께</dt>
                <dd>{CSPEC[hot]?.glass}</dd>
              </div>
            </dl>
            {CALC.some((x) => x.code === hot) ? (
              <Link href={`#calc`} className="sy-motion-go" onClick={() => window.dispatchEvent(new CustomEvent("sy:combo", { detail: hot }))}>
                이 조합으로 치수 계산 <Arrow />
              </Link>
            ) : (
              // 계산기가 받지 않는 조합(2S1F · 5S · 6S · 폴딩 · 피벗 · 여닫이)은 규격 검토 요청으로
              <Link href={ask({ memo: `${hot} 조합 규격 검토를 요청합니다.` })} className="sy-motion-go">
                이 조합 규격 검토 요청 <Arrow />
              </Link>
            )}
          </div>
        </aside>
      </div>
      <p className="sy-src" data-rv>
        표의 문짝 폭과 높이는 시스템 한계입니다. OPK 코리아 제작 범위는 방식 안내 페이지를 따릅니다.
      </p>
      <p className="sy-src" data-rv>
        출처: OPK 2025 카탈로그, OPK Europe 제품 페이지. 하중과 레일 폭은 유리와 옵션에 따라 달라집니다. 규격표는 [규격표 / 도면 요청]으로 받습니다. 발주 전에 확인해 주십시오. {/* (가) PH-030 · PH-031 3S~6S 하중 · 레일 폭은 추정 값 */}
      </p>
    </section>
  );
}

/* ── ④ 치수 계산기 (참고용) ── */
const CALC = [
  { code: "1S", n: 1, type: "single" },
  { code: "2S", n: 2, type: "stack" },
  { code: "3S", n: 3, type: "stack" },
  { code: "4S", n: 4, type: "stack" },
  { code: "양개 2짝", n: 2, type: "bi" },
] as const;
const OVERLAP = 50; // 짝 사이 겹침(mm) — 가정값 (가) PH-077
const KG_PER_MM_M2 = 2.5; // 유리 1mm 두께당 m² 무게(kg) (가) PH-077
const FRAME_KG = 4; // 문짝 1장 골조 · 하드웨어 무게 가정(kg) (가) PH-077
const MAX_PANEL = 1400; // 슬라이딩 문짝 최대 폭(mm) (가) PH-075
const MAX_H = 2700; // 슬라이딩 최대 높이(mm) (가) PH-075
type CalcR = { n: number; type: string; panel: number; left: number; right: number; rail: number };
function ElevPlan({ W, H, t, r, open }: { W: number; H: number; t: number; r: CalcR; open: boolean }) {
  const VW = 560, VH = 330, PADX = 46, GY = 262, TOPY = 64;
  const total = r.left + W + r.right;
  const k = Math.min((VW - PADX * 2) / total, (GY - TOPY - 30) / H);
  const x0 = (VW - total * k) / 2 + r.left * k; // 개구부 왼쪽
  const x1 = x0 + W * k;
  const yTop = GY - H * k;
  const pw = r.panel * k;
  const ph = H * k - 6;
  const railY = yTop - 14;
  const railL = x0 - r.left * k - 4;
  const railR = x1 + r.right * k + 4;
  const screws = Math.max(2, Math.round((railR - railL) / 110));
  // 닫혔을 때 문짝 위치
  const closed: number[] = r.type === "bi" ? [x0, x1 - pw] : r.type === "single" ? [x0] : Array.from({ length: r.n }, (_, i) => x0 + (r.n === 1 ? 0 : ((W - r.panel) * k * i) / (r.n - 1)));
  // 열렸을 때 위치
  const opened: number[] = r.type === "bi" ? [x0 - pw, x1] : r.type === "single" ? [x1] : closed.map((_, i) => x1 + i * 3);
  const fmt = (v: number) => Math.round(v).toLocaleString();
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} className="sy-elev" aria-label={`정면도 — 개구부 ${fmt(W)} × ${fmt(H)}mm, 문짝 ${r.n}짝`}>
      <defs>
        <pattern id="el-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v7" stroke="#c9c5ba" strokeWidth="1.4" />
        </pattern>
        <pattern id="el-park" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <path d="M0 0v6" stroke="#9fd06f" strokeWidth="1" />
        </pattern>
        <linearGradient id="el-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef5f2" stopOpacity=".95" />
          <stop offset=".55" stopColor="#dbe7e2" stopOpacity=".8" />
          <stop offset="1" stopColor="#c9d8d2" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id="el-room" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3f1ec" />
          <stop offset=".8" stopColor="#ebe8e1" />
          <stop offset="1" stopColor="#e2ddd2" />
        </linearGradient>
        <linearGradient id="el-frame" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a3e39" />
          <stop offset=".5" stopColor="#1a1c19" />
          <stop offset="1" stopColor="#2c2f2b" />
        </linearGradient>
        <radialGradient id="el-shadow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#151715" stopOpacity=".22" />
          <stop offset="1" stopColor="#151715" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="el-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7e3d9" />
          <stop offset="1" stopColor="#f5f3ee" />
        </linearGradient>
      </defs>
      {/* 천장 · 바닥 · 벽 */}
      <rect x="10" y={railY - 16} width={VW - 20} height="8" fill="url(#el-hatch)" className="el-ceil" />
      <path d={`M10 ${railY - 8}H${VW - 10}`} className="el-line" />
      <rect x="10" y={GY} width={VW - 20} height="22" fill="url(#el-floor)" />
      <path d={`M10 ${GY}H${VW - 10}`} className="el-line b" />
      <rect x="10" y={railY - 8} width={Math.max(0, x0 - 10)} height={GY - railY + 8} fill="url(#el-hatch)" className="el-wall" />
      <rect x={x1} y={railY - 8} width={Math.max(0, VW - 10 - x1)} height={GY - railY + 8} fill="url(#el-hatch)" className="el-wall" />
      <path d={`M${x0} ${railY - 8}V${GY}M${x1} ${railY - 8}V${GY}`} className="el-line b" />
      {/* 개구부 너머 방 — 먼 벽 · 바닥선 · 걸레받이 */}
      <rect x={x0} y={railY - 8} width={x1 - x0} height={GY - railY + 8} fill="url(#el-room)" />
      <path d={`M${x0} ${GY - (GY - yTop) * 0.16}H${x1}`} className="el-far" />
      <path d={`M${x0} ${GY - (GY - yTop) * 0.16 + 3}H${x1}`} className="el-far t" />
      {/* 문틀 몰딩 */}
      <rect x={x0 - 4} y={railY - 8} width="4" height={GY - railY + 8} className="el-trim" />
      <rect x={x1} y={railY - 8} width="4" height={GY - railY + 8} className="el-trim" />
      {/* 열렸을 때 문짝이 모이는 벽 자리 */}
      {r.left > 0 && <rect x={x0 - r.left * k} y={yTop + 3} width={r.left * k} height={ph} fill="url(#el-park)" className="el-park" />}
      {r.right > 0 && <rect x={x1} y={yTop + 3} width={r.right * k} height={ph} fill="url(#el-park)" className="el-park" />}
      {/* 상부 레일 */}
      <rect x={railL} y={railY} width={railR - railL} height="9" rx="1.5" className="el-rail" />
      {Array.from({ length: screws }, (_, i) => (
        <circle key={i} cx={railL + 8 + ((railR - railL - 16) * i) / (screws - 1)} cy={railY + 4.5} r="1.6" className="el-screw" />
      ))}
      {/* 문짝 — 프레임(상하 레일 · 세로대) · 유리(겹치면 진해짐) · 반사 · 손잡이 · 롤러 행거 · 하부 가이드 · 바닥 그림자 */}
      {closed.map((cx, i) => {
        const dx = (open ? opened[i] : cx) - cx;
        const hand = r.type === "bi" ? (i === 0 ? pw - 10 : 7) : 7;
        const fr = Math.max(2, Math.min(3.2, pw * 0.028));
        const y0 = yTop + 3;
        return (
          <g key={i} className="el-leaf-g" style={{ transform: `translateX(${dx}px)`, transitionDelay: `${(open ? i : r.n - 1 - i) * 0.08}s` }}>
            <ellipse cx={cx + pw / 2} cy={GY + 2} rx={pw * 0.55} ry="4" fill="url(#el-shadow)" />
            {/* 롤러 행거 — 레일 아래에 매달린 바퀴 한 쌍 (좁은 문짝은 가운데 하나) */}
            {(pw < 70 ? [0.5] : [0.24, 0.76]).map((p) => (
              <g key={p} className="el-troll">
                <path d={`M${cx + pw * p} ${railY + 13}V${y0}`} />
                <rect x={cx + pw * p - 5} y={railY + 8.5} width="10" height="4" rx="1" />
              </g>
            ))}
            <rect x={cx + fr} y={y0 + fr} width={Math.max(0, pw - fr * 2)} height={Math.max(0, ph - fr * 2.6)} fill="url(#el-glass)" className="el-glass" />
            <path d={`M${cx + pw * 0.16} ${y0 + ph * 0.1}l${pw * 0.26} ${-ph * 0.07}M${cx + pw * 0.16} ${y0 + ph * 0.17}l${pw * 0.42} ${-ph * 0.11}M${cx + pw * 0.62} ${y0 + ph * 0.86}l${pw * 0.22} ${-ph * 0.06}`} className="el-shine" />
            <rect x={cx} y={y0} width={pw} height={ph} className={`el-leaf${i === 0 ? " g" : ""}`} />
            <rect x={cx} y={y0} width={pw} height={fr} fill="url(#el-frame)" />
            <rect x={cx} y={y0 + ph - fr * 1.6} width={pw} height={fr * 1.6} fill="url(#el-frame)" />
            <rect x={cx} y={y0} width={fr} height={ph} fill="url(#el-frame)" />
            <rect x={cx + pw - fr} y={y0} width={fr} height={ph} fill="url(#el-frame)" />
            <g className="el-hand">
              <path d={`M${cx + hand + 1.6} ${y0 + ph * 0.4}h-3M${cx + hand + 1.6} ${y0 + ph * 0.4 + Math.min(52, ph * 0.32)}h-3`} />
              <rect x={cx + hand} y={y0 + ph * 0.4 - 3} width="3.4" height={Math.min(58, ph * 0.32) + 6} rx="1.7" />
            </g>
            <rect x={cx + pw / 2 - 5} y={GY - 3} width="10" height="3" rx="1" className="el-guide" />
          </g>
        );
      })}
      {/* 치수선 — 레일 길이(위) · 개구부 폭(아래) · 높이(왼쪽) · 문짝 폭 */}
      <g className="el-dim">
        <path d={`M${railL} 30H${railR}M${railL} 24v12M${railR} 24v12`} />
        <rect x={(railL + railR) / 2 - 52} y="22" width="104" height="16" rx="8" className="el-tagbg g" />
        <text x={(railL + railR) / 2} y="34" className="el-t g">레일 {fmt(r.rail)}</text>
        <path d={`M${x0} ${GY + 36}H${x1}M${x0} ${GY + 30}v12M${x1} ${GY + 30}v12`} />
        <rect x={(x0 + x1) / 2 - 40} y={GY + 28} width="80" height="16" rx="8" className="el-tagbg" />
        <text x={(x0 + x1) / 2} y={GY + 40} className="el-t">폭 {fmt(W)}</text>
        <path d={`M${x0 - 18} ${yTop}V${GY}M${x0 - 24} ${yTop}h12M${x0 - 24} ${GY}h12`} />
        <g transform={`rotate(-90 ${x0 - 18} ${(yTop + GY) / 2})`}>
          <rect x={x0 - 18 - 38} y={(yTop + GY) / 2 - 8} width="76" height="16" rx="8" className="el-tagbg" />
          <text x={x0 - 18} y={(yTop + GY) / 2 + 4} className="el-t">높이 {fmt(H)}</text>
        </g>
        {!open && (
          <>
            <path d={`M${closed[0]} ${yTop + 18}H${closed[0] + pw}`} className="in" />
            <text x={closed[0] + pw / 2} y={yTop + 32} className="el-t s">{fmt(r.panel)}</text>
          </>
        )}
      </g>
      <text x={VW - 12} y={VH - 6} className="el-t note">유리 {t}mm / 축척 도면 / 단위 mm</text>
    </svg>
  );
}

export function SyCalc() {
  const [code, setCode] = useState<string>("3S");
  const [w, setW] = useState(2400);
  const [h, setH] = useState(2400);
  const [t, setT] = useState(10);
  useEffect(() => {
    const on = (e: Event) => {
      const c = (e as CustomEvent<string>).detail;
      if (CALC.some((x) => x.code === c)) setCode(c);
    };
    window.addEventListener("sy:combo", on);
    return () => window.removeEventListener("sy:combo", on);
  }, []);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"3d" | "plan">("3d");
  // 입력 중에는 자유롭게, 계산은 허용 범위 안의 값으로
  const W = Math.min(9000, Math.max(600, w || 0));
  const H = Math.min(3200, Math.max(1800, h || 0));
  const badW = w < 600 || w > 9000;
  const badH = h < 1800 || h > 3200;
  const r = useMemo(() => {
    const c = CALC.find((x) => x.code === code) ?? CALC[2];
    const n = c.n;
    const panel = c.type === "single" ? W + OVERLAP : c.type === "bi" ? (W + OVERLAP) / 2 : (W + OVERLAP * (n - 1)) / n;
    // 레일: 닫힌 자리 + 열렸을 때 문짝이 모이는 자리 + 여유 100
    const left = c.type === "bi" ? panel : 0;
    const right = c.type === "bi" ? panel : c.type === "single" ? panel : panel;
    const rail = W + left + right - (c.type === "single" ? OVERLAP : 0) + 100 - (c.type === "bi" ? OVERLAP : 0);
    const kg = (panel / 1000) * (H / 1000) * t * KG_PER_MM_M2 + FRAME_KG;
    const limit = c.code === "1S" ? 60 : 80;
    // 11-19 19 #21: 유리를 8mm로 줄여도 넘는지 (그럼 「유리 두께 줄이기」로는 안 풀림)
    const kg8 = (panel / 1000) * (H / 1000) * 8 * KG_PER_MM_M2 + FRAME_KG;
    return { n, type: c.type, panel: Math.round(panel), left, right, rail: Math.round(rail), kg: Math.round(kg * 10) / 10, kg8: Math.round(kg8 * 10) / 10, limit, narrow: panel < 600, wide: panel > MAX_PANEL, okKg: kg <= limit };
  }, [code, W, H, t]);
  // 11-19 19 #20: 1S(고스트 기준)는 높이 2,600mm까지 (가) PH-076
  const maxH = code === "1S" ? 2600 : MAX_H;
  const tall = H > maxH;
  const last = code === "4S" || code === "양개 2짝";
  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v || 0));
  return (
    <section id="calc" className="pp-sec sy-anchor" aria-labelledby="sy-calc-h">
      <Head id="sy-calc-h" k="QUICK SIZING" t="치수 계산기" d="개구부 크기와 조합을 넣으면 문짝 1장 폭, 레일 길이, 예상 무게를 바로 계산합니다. 견적 전에 가늠하는 참고값입니다." />
      <div className="sy-calc" data-rv>
        <div className="sy-calc-in">
          <p className="sy-calc-l">조합</p>
          <div className="sy-seg">
            {CALC.map((c) => (
              <button key={c.code} type="button" className={code === c.code ? "on" : undefined} onClick={() => setCode(c.code)}>
                {c.code}
              </button>
            ))}
          </div>
          <p className="sy-assume">2S1F, 5S, 6S, 폴딩, 피벗, 여닫이는 계산하지 않습니다. 아래 [이 치수로 규격 검토 요청]을 누르고 메모에 조합을 적어 주십시오.</p>
          {code === "1S" && <p className="sy-assume">1S는 고스트 도어 기준으로 계산합니다. 하중 60kg, 높이 2,600mm까지입니다. 포켓 도어는 하중 80kg, 문짝 폭 630mm부터, 높이 2,400mm까지입니다.</p>}
          <div className="sy-fields">
            <label>
              <span>개구부 폭</span>
              <input type="number" inputMode="numeric" value={w} min={600} max={9000} step={10} onChange={(e) => setW(clamp(+e.target.value, 0, 9000))} />
              <em>mm</em>
            </label>
            <label>
              <span>개구부 높이</span>
              <input type="number" inputMode="numeric" value={h} min={1800} max={3200} step={10} onChange={(e) => setH(clamp(+e.target.value, 0, 3200))} />
              <em>mm</em>
            </label>
            <label>
              <span>유리 두께</span>
              <Dropdown className="opk-dd-sm" label="유리 두께" value={String(t)} onChange={(v) => setT(+v)} options={[8, 10, 11].map((x) => ({ value: String(x), label: String(x) }))} />
              <em>mm</em>
            </label>
          </div>
          {(badW || badH || r.narrow || r.wide || tall || !r.okKg) && (
            <p className="sy-warn">
              {badW && `개구부 폭은 600~9,000mm로 넣어 주십시오. 지금 결과는 ${W.toLocaleString()}mm로 계산한 값입니다. `}
              {badH && `개구부 높이는 1,800~3,200mm로 넣어 주십시오. 지금 결과는 ${H.toLocaleString()}mm로 계산한 값입니다. `}
              {r.narrow && (code === "양개 2짝" ? "양개 2짝은 개구부 1,150mm부터 계산합니다. 더 좁으면 1S를 골라 주십시오. " : `문짝 1장 폭이 600mm보다 좁습니다. ${r.n - 1}S를 골라 주십시오. `)}
              {r.wide && (code === "1S" ? "1S로는 문짝 폭이 1,400mm를 넘습니다. 2S 이상을 골라 주십시오. " : last ? `${code}로도 문짝 폭이 1,400mm를 넘습니다. 5S, 6S는 조합 표에서 규격 검토를 요청해 주십시오. ` : "문짝 1장 폭이 1,400mm를 넘습니다. 짝 수를 늘려 주십시오. ")}
              {!r.okKg && (r.kg8 > r.limit ? `유리를 8mm로 줄여도 ${r.kg8}kg으로 하중 ${r.limit}kg을 넘습니다. ${last ? "조합 표에서 규격 검토를 요청해 주십시오." : "짝 수를 늘려 주십시오."} ` : `하중 ${r.limit}kg을 넘습니다. 유리를 8mm로 줄이면 ${r.kg8}kg입니다. `)}
              {tall && `높이가 ${maxH.toLocaleString()}mm를 넘습니다. 조합 표의 최대 높이를 확인해 주십시오.`}
            </p>
          )}
          <input className="sy-range" type="range" min={900} max={6000} step={10} value={clamp(w, 900, 6000)} onChange={(e) => setW(+e.target.value)} aria-label="개구부 폭 조절" />
          <p className="sy-assume">가정: 짝 사이 겹침 {OVERLAP}mm, 유리 {KG_PER_MM_M2}kg/㎡·mm, 문짝당 골조와 하드웨어 {FRAME_KG}kg, 레일 여유 100mm</p>
        </div>
        <div className="sy-calc-out">
          {/* 정면 축척 도면 — 폭 · 높이 · 조합이 바뀌면 바로 다시 그림. 열림을 누르면 문짝이 모이는 자리로 이동 */}
          {/* 11-17: 기본 = 실시간 3D 모델 · 「도면」 = 치수선이 있는 정면 축척 도면 */}
          <div className="sy-view-tg" role="tablist" aria-label="보기 방식">
            <button type="button" role="tab" aria-selected={view === "3d"} className={view === "3d" ? "on" : undefined} onClick={() => setView("3d")}>
              3D
            </button>
            <button type="button" role="tab" aria-selected={view === "plan"} className={view === "plan" ? "on" : undefined} onClick={() => setView("plan")}>
              도면
            </button>
          </div>
          {view === "3d" ? (
            <div className="sy-3d-wrap">
              <Calc3D W={W} H={H} t={t} r={r} open={open} />
              <span className="sy-3d-chip b">{W.toLocaleString()} × {H.toLocaleString()}mm, 문짝 {r.panel.toLocaleString()}mm</span>
            </div>
          ) : (
            <ElevPlan W={W} H={H} t={t} r={r} open={open} />
          )}
          <div className="sy-plan-bar">
            <span className="sy-legend">
              <i className="lg-leaf" /> 문짝 <i className="lg-park" /> 열렸을 때 문짝 자리 <i className="lg-rail" /> 상부 레일
            </span>
            <button type="button" className={`sy-oc${open ? " on" : ""}`} onClick={() => setOpen((v) => !v)}>
              <i aria-hidden="true" />
              {open ? "닫힘 보기" : "열림 보기"}
            </button>
          </div>
          <ul className="sy-res">
            <li>
              <small>문짝 1장 폭</small>
              <b>
                {r.panel.toLocaleString()}
                <em>mm</em>
              </b>
              <span className={r.narrow || r.wide ? "warn" : "ok"}>{r.narrow ? (code === "양개 2짝" ? "600mm 미만, 1S 고르기" : "600mm 미만, 짝 수 줄이기") : r.wide ? (code === "1S" ? "1,400mm 초과, 2S 이상 고르기" : last ? "1,400mm 초과, 규격 검토 요청" : "1,400mm 초과, 짝 수 늘리기") : "600~1,400mm 안"}</span>
            </li>
            <li>
              <small>레일 길이</small>
              <b>
                {r.rail.toLocaleString()}
                <em>mm</em>
              </b>
              <span>여유 100mm 포함</span>
            </li>
            <li>
              <small>문짝 1장 예상 무게</small>
              <b>
                {r.kg}
                <em>kg</em>
              </b>
              <span className={r.okKg ? "ok" : "warn"}>{r.okKg ? `허용 하중 ${r.limit}kg 안` : r.kg8 > r.limit ? `허용 하중 ${r.limit}kg 초과, ${last ? "규격 검토 요청" : "짝 수 늘리기"}` : `허용 하중 ${r.limit}kg 초과, 유리 두께 줄이기`}</span>
            </li>
            <li>
              <small>문짝 수</small>
              <b>
                {r.n}
                <em>짝</em>
              </b>
              <span>움직이는 짝 기준</span>
            </li>
          </ul>
          <Link href={ask({ memo: `조합 ${code}, 개구부 폭 ${W.toLocaleString()} × 높이 ${H.toLocaleString()}mm, 유리 ${t}mm. 계산값: 문짝 1장 폭 ${r.panel.toLocaleString()}mm, 레일 ${r.rail.toLocaleString()}mm, 문짝 무게 약 ${r.kg}kg. 이 치수로 규격 검토를 요청합니다.` })} className="pp-btn sy-calc-cta">
            이 치수로 규격 검토 요청 <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── ⑤ 설치 조건 — 단면 도식 4장 ── */
const INSTALL = [
  { k: "천장 보강", d: "상부 레일을 쓰는 방식은 레일을 고정할 천장 안쪽을 합판이나 각재로 보강합니다. 문짝 무게를 천장이 받습니다.", tag: "필수", art: "ceil", img: "/media/system/ins-ceil.webp", lg: [["#5b5953", "슬래브"], ["#9c6b38", "보강재"], ["#cfcdc6", "천장판"], ["#1d201c", "상부 레일"]] },
  { k: "천장 매립 홈", d: "매립형은 천장에 레일이 들어갈 홈을 냅니다. 고스트 도어는 홈 폭 18mm, 매립 깊이 약 60mm입니다. 엇갈림 도어는 조합 표의 레일 폭에 맞춰 홈을 냅니다." /* (가) PH-076 매립 깊이 · 엇갈림 매립 여유 값 필요 */, tag: "매립형", art: "groove", img: "/media/system/ins-groove.webp", lg: [["#cfcdc6", "천장판 홈"], ["#1d201c", "숨은 레일"], ["#9c6b38", "매립 틀"]] },
  { k: "바닥 / 가이드", d: "바닥 레일 없이 작은 하부 가이드만 둡니다. 바닥 마감 높이를 먼저 확인해 주십시오." /* (가) PH-074 바닥 레일 유무 */, tag: "필수", art: "floor", img: "/media/system/ins-floor.webp", lg: [["#6eb92b", "하부 가이드"], ["#8c6440", "바닥 마감"]] },
  { k: "마감 순서", d: "노출형은 천장 마감 뒤에 레일 → 문짝 → 조정 순으로 설치합니다. 매립형은 천장 마감 전에 레일을 넣고, 마감 뒤에 문짝 → 조정 순으로 설치합니다." /* (가) PH-080 */, tag: "순서", art: "order" },
];
const IDefs = () => (
  <defs>
    <pattern id="ia-con" width="10" height="10" patternUnits="userSpaceOnUse">
      <rect width="10" height="10" fill="#dcd8ce" />
      <circle cx="2.5" cy="3" r=".9" fill="#b9b4a8" />
      <circle cx="7" cy="7.5" r="1.2" fill="#c4bfb3" />
      <path d="M6 1.5l1.6 1" stroke="#b3aea1" strokeWidth=".6" />
    </pattern>
    <pattern id="ia-wood" width="8" height="8" patternUnits="userSpaceOnUse">
      <rect width="8" height="8" fill="#dcc097" />
      <path d="M0 2.5c2-.8 4 .8 8 0M0 6c2.5-.8 5 .8 8 0" stroke="#bf9c6b" strokeWidth=".7" fill="none" />
    </pattern>
    <pattern id="ia-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0 0v6" stroke="#bdb8ac" strokeWidth="1" />
    </pattern>
    <linearGradient id="ia-alu" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4a4e48" />
      <stop offset="1" stopColor="#1e211d" />
    </linearGradient>
    <linearGradient id="ia-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#eef5f2" />
      <stop offset="1" stopColor="#cfdcd6" />
    </linearGradient>
  </defs>
);
const Screw = ({ x, y, h = 14 }: { x: number; y: number; h?: number }) => (
  <g className="screw">
    <path d={`M${x} ${y}v${h}`} />
    <path d={`M${x - 3} ${y}h6`} className="hd" />
  </g>
);
const InstallArt = ({ a }: { a: string }) => (
  <svg viewBox="0 0 260 150" aria-hidden="true">
    <IDefs />
    {a === "ceil" && (
      <>
        {/* 슬래브 · 보강재 · 천장판 · 레일 · 롤러 · 문짝 */}
        <rect x="8" y="8" width="244" height="22" fill="url(#ia-con)" className="sec" />
        <rect x="88" y="30" width="84" height="16" fill="url(#ia-wood)" className="sec" />
        <rect x="8" y="46" width="80" height="6" className="board" />
        <rect x="172" y="46" width="80" height="6" className="board" />
        <Screw x={104} y={22} h={30} />
        <Screw x={156} y={22} h={30} />
        <rect x="94" y="46" width="72" height="13" rx="2" fill="url(#ia-alu)" />
        <path d="M100 59v6h60v-6" className="lip" />
        <circle cx="114" cy="66" r="6" className="wheel" />
        <circle cx="146" cy="66" r="6" className="wheel" />
        <circle cx="114" cy="66" r="2" className="hub" />
        <circle cx="146" cy="66" r="2" className="hub" />
        <path d="M130 66v8" className="ln" />
        <rect x="100" y="74" width="60" height="70" fill="url(#ia-glass)" className="leaf" />
        <rect x="100" y="74" width="60" height="5" className="top" />
        <path d="M84 38H40" className="call" />
        <circle cx="86" cy="38" r="2" className="dot" />
        <text x="36" y="41" className="t end">보강재</text>
        <path d="M176 20h40" className="call" />
        <text x="220" y="23" className="t start">슬래브</text>
        <path d="M172 52h44" className="call" />
        <text x="220" y="55" className="t start">상부 레일</text>
      </>
    )}
    {a === "groove" && (
      <>
        <rect x="8" y="8" width="244" height="18" fill="url(#ia-con)" className="sec" />
        <path d="M8 26h92v24h60V26h92v10H170v24H90V36H8z" fill="url(#ia-hatch)" className="sec" />
        <path d="M8 36h82M170 36h82" className="board-l" />
        <rect x="104" y="30" width="52" height="20" rx="2" fill="url(#ia-alu)" />
        <path d="M110 50v4h40v-4" className="lip" />
        <circle cx="120" cy="58" r="5" className="wheel" />
        <circle cx="140" cy="58" r="5" className="wheel" />
        <rect x="108" y="66" width="44" height="78" fill="url(#ia-glass)" className="leaf" />
        <path d="M90 74H170" className="dim" />
        <path d="M90 68v12M170 68v12" className="dim" />
        <rect x="112" y="80" width="36" height="16" rx="8" className="tagbg" />
        <text x="130" y="92" className="t g b">18mm</text>
        <path d="M60 34H24" className="call" />
        <text x="20" y="31" className="t start" transform="translate(0 -6)">천장 마감면</text>
        <text x="200" y="74" className="t start s">레일은 천장 안,</text>
        <text x="200" y="86" className="t start s">마감선만 보임</text>
      </>
    )}
    {a === "floor" && (
      <>
        <rect x="8" y="122" width="244" height="22" fill="url(#ia-con)" className="sec" />
        <rect x="8" y="112" width="244" height="10" className="floor" />
        <path d="M8 112h244" className="ln" />
        <rect x="96" y="12" width="68" height="94" fill="url(#ia-glass)" className="leaf" />
        <rect x="96" y="100" width="68" height="6" className="top" />
        <path d="M126 106v-10h8v10" className="slot" />
        <rect x="123" y="106" width="14" height="6" rx="1.5" className="guide" />
        <Screw x={127} y={110} h={9} />
        <Screw x={133} y={110} h={9} />
        <path d="M137 109h50" className="call" />
        <text x="191" y="112" className="t start">하부 가이드</text>
        <path d="M30 104c10-8 26-8 36 0" className="ok" />
        <path d="M44 96l4 4 8-8" className="ok" />
        <text x="22" y="90" className="t start g b">레일 없음</text>
        <text x="22" y="62" className="t start s">바닥이 평평하게</text>
        <text x="22" y="74" className="t start s">이어짐</text>
      </>
    )}
    {a === "order" && (
      <>
        <path d="M30 70h200" className="track" />
        <path d="M30 70h200" className="track-g" />
        {[
          { s: "보강", d: "천장 안" },
          { s: "천장 마감", d: "도배 / 도장" },
          { s: "레일", d: "수평 확인" },
          { s: "문짝 / 조정", d: "높이 / 댐핑" },
        ].map((o, i) => (
          <g key={o.s} transform={`translate(${30 + i * 66.7} 70)`}>
            <circle r="15" className={i === 3 ? "dot2 g" : "dot2"} />
            <text y="4.5" className={i === 3 ? "n w" : "n"}>
              {i + 1}
            </text>
            <text y="36" className="t b">
              {o.s}
            </text>
            <text y="50" className="t s">
              {o.d}
            </text>
          </g>
        ))}
        <text x="130" y="26" className="t s">마감 전에 레일 위치와 보강을 먼저 확정</text>
      </>
    )}
  </svg>
);
export function SyInstall() {
  return (
    <section id="install" className="pp-sec sy-anchor" aria-labelledby="sy-ins-h">
      <div className="sy-ins-top">
        <Head id="sy-ins-h" k="SITE REQUIREMENTS" t="설치 조건" d="천장 마감 전에 정해야 하는 네 가지입니다. 허용 오차와 보강 규격은 규격 검토 때 현장 도면에 맞춰 안내합니다." /* (가) PH-080 */ />
        <figure className="sy-ins-ph" data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/system/sy-install.webp" alt="천장 보강 위에 상부 레일을 고정하는 시공 모습" loading="lazy" />
          <AiBadge className="pp-note" />
        </figure>
      </div>
      <ol className="sy-ins">
        {INSTALL.map((x, i) => (
          <li key={x.k} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
            {/* 11-17: 1~3 = Blender 3D 단면 렌더 · 4 = 공정 단계 그림 */}
            {"img" in x && x.img ? (
              <figure className="sy-ins-3d">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.img} alt="" loading="lazy" />
                <ul className="sy-ins-lg">
                  {x.lg?.map(([c, t]) => (
                    <li key={t}>
                      <i style={{ background: c }} />
                      {t}
                    </li>
                  ))}
                </ul>
              </figure>
            ) : (
              <div className="sy-ins-art">
                <InstallArt a={x.art} />
              </div>
            )}
            <div className="sy-ins-tx">
              <p>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <b>{x.k}</b>
                <span className={x.tag === "필수" ? "need" : undefined}>{x.tag}</span>
              </p>
              <small>{x.d}</small>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ── ⑥ 시리즈 · 카탈로그 (대표 시스템 규격 카드 아래, 줄글 대신 알약) ── */
const EU = "https://www.opkeurope.com/fileadmin/user_upload";
const SERIES = [
  // 11-19 19 #38: 카탈로그 언어 = 자료실 resources 의 lang 값
  { k: "건축 시스템", en: "BUILDING", s: ["Perfect System", "Spaceship 5 / 11 / 16 / 80 / 120 / 160 / Q", "E-Space", "Tiangong 1 / 6", "Hollow 5", "Satellite 1–4 / 15", "Navigator 2 / 3 / 4", "Hidden Door"], cat: `${EU}/Produkte/Kataloge_allgemein/2026/perfect_Systems/opk_Perfect_System_2026_M%C3%A4rz_1_.pdf`, lang: "영어, 독일어" },
  { k: "방 분할 시스템", en: "ROOM DIVIDING", s: ["Cruiser 2 / 3 / 4 / 5", "Cruiser EcoLine", "Free Folding", "Hollow 6"], cat: `${EU}/AutoProdukte/Neue_Kataloge_Mai_2025/opk_Product_Experience_2025_Web_English.pdf`, lang: "영어" },
  { k: "가구 시스템", en: "FURNITURE", s: ["Ocean 1 / 9", "Sailing 2 / 4", "Submarine 3 / 4 / 9 / S", "Flagship 5", "Speedboat", "Aircraft 6", "Miniroller", "Rotary", "가구 포켓 도어"], cat: `${EU}/Produkte/Kataloge_allgemein/2026/Katalog_2026/OPK_Katalog_2026_M%C3%A4rz_DE-UK-FR.pdf`, lang: "독일어, 영어, 프랑스어" },
  { k: "샤워부스 시스템", en: "SHOWER", s: ["Navigator 1–11", "Shenzhou", "Tanyue", "Yutu"], cat: `${EU}/Produkte/Kataloge_allgemein/2026/Shower/Shower_System_Product_Catalogue_DE.pdf`, lang: "독일어" },
  { k: "창호 시스템", en: "WINDOW", s: ["Drift Window"], cat: "", lang: "" },
];
export function SySeries() {
  return (
    <div className="sy-series" data-rv>
      <p className="sy-series-k">라인별 시리즈 전체</p>
      <ul>
        {SERIES.map((x) => (
          <li key={x.k}>
            <div>
              <small>{x.en}</small>
              <b>{x.k}</b>
            </div>
            <p>
              {x.s.map((n) => (
                <em key={n}>{n}</em>
              ))}
            </p>
            {x.cat ? (
              <a href={x.cat} target="_blank" rel="noreferrer" className="sy-pdf" aria-label={`${x.k} 카탈로그 PDF (${x.lang}), 새 창`}>
                카탈로그 PDF ({x.lang}) <i aria-hidden="true">↗</i>
              </a>
            ) : (
              <span className="sy-pdf off">카탈로그는 파트너 문의로 요청</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── ⑦ 하드웨어 + 공급 조건 ── */
// 11-19 B2B 검수: 라인 문구는 content hwLineup 한 곳에서 (OPK DE = 한국형, (가) PH-079)
const HW_IMG = ["/media/generated/ent-sample-hw.webp", "/media/generated/history-origin.webp"];
const HW = hwLineup.map((h, i) => ({ n: h.name, tag: h.tag, d: h.desc, items: h.items, img: HW_IMG[i] ?? HW_IMG[0] }));
const SUPPLY = [
  ["국내 재고", "주요 레일 / 롤러 상시 보유"], // (가) PH-032
  ["표준 납기", "재고품 3영업일, 맞춤품 4주"], // (가) PH-033
  ["최소 주문", "부품 코드별 1박스 (포장 단위)"], // (가) PH-020 · PH-034 — 1박스 수량 값 필요
  ["문의 회신", `${consultTerms.reply.replace(/에$/, "")}`], // (가) PH-012 — 「영업일 1일 안」
  ["도면 검토", "도면 받고 약 3일"], // (가) PH-067
] as const;
export function SyHardware() {
  return (
    <section id="hardware" className="pp-sec sy-anchor" aria-labelledby="sy-hw-h">
      <Head id="sy-hw-h" k="HARDWARE LINE-UP" t="OPK 하드웨어와 공급 조건" d="부품 코드별 1박스부터 주문합니다. 재고품은 3영업일, 맞춤품은 4주가 표준 납기입니다." /* (가) PH-020 · PH-033 */ />
      <ul className="sy-hw">
        {HW.map((h, i) => (
          <li key={h.n} data-rv style={{ ["--d" as string]: `${i * 0.08}s` }}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={h.img} alt="" loading="lazy" />
              <Badge className="sy-hw-tag">{h.tag}</Badge>
            </figure>
            <div>
              <b>{h.n}</b>
              <p>{h.d}</p>
              <ul>
                {h.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <dl className="sy-supply" data-rv>
        {SUPPLY.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ── ⑧ 유지 · 교체 부품 ── */
const CARE = [
  { k: "롤러만 교체", d: "롤러는 문 전체를 바꾸지 않고 따로 교체합니다.", v: "교체 주기 약 10년 (하루 20회 사용)" /* (가) PH-035 */ },
  { k: "높이 / 댐핑 조정", d: "문이 처지거나 뻑뻑하면 육각 렌치로 높이와 댐핑을 다시 맞춥니다.", v: "현장 조정" },
  { k: "댐핑 장치 교체", d: "끝에서 멈추는 힘이 약해지면 댐핑 장치만 바꿔 끼웁니다.", v: "부품 단위 교체" },
  { k: "단종 뒤 부품 공급", d: "같은 부품 코드로 교체 부품을 공급합니다.", v: "단종 뒤 7년" /* (가) PH-036 */ },
];
export function SyCare() {
  return (
    <section id="care" className="pp-sec sy-anchor" aria-labelledby="sy-care-h">
      <div className="sy-care">
        <figure data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/system/sy-rollerswap.webp" alt="육각 렌치로 상부 롤러를 조정 / 교체하는 모습" loading="lazy" />
          <AiBadge className="pp-note" />
        </figure>
        <div>
          <Head id="sy-care-h" k="SPARE PARTS" t="유지와 교체 부품" d="하자 보수와 관리 담당자를 위한 정보입니다. 움직이는 부품은 따로 교체할 수 있게 설계했습니다." />
          <ul className="sy-care-list" data-rv>
            {CARE.map((c, i) => (
              <li key={c.k}>
                <em>{String(i + 1).padStart(2, "0")}</em>
                <div>
                  <b>{c.k}</b>
                  <span>{c.d}</span>
                </div>
                <i className={c.v.includes("확인 중") ? "tba" : undefined}>{c.v}</i>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── ⑨ 샘플 박스 ── */
const BOX = ["/media/generated/ent-sample-hw.webp", "/media/generated/ent-sample-fg.webp", "/media/system/sy-glassbox.webp"];
export function SySample() {
  return (
    <section id="sample" className="pp-sec sy-anchor" aria-labelledby="sy-sample-h">
      <Head id="sy-sample-h" k="SAMPLE BOX" t="발주 전에 샘플 박스로 확인" d="하드웨어, 골조, 유리 박스 3종입니다. 필요한 박스만 골라 신청하십시오." />
      <div className="sy-sample">
        {sampleBoxes.map((b, i) => (
          <article key={b.name} data-rv style={{ ["--d" as string]: `${i * 0.06}s` }}>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={BOX[i]} alt="" loading="lazy" />
              <AiBadge className="pp-note" />
            </figure>
            <small>BOX {String(i + 1).padStart(2, "0")}</small>
            <b>{b.name}</b>
            <span>{b.desc}</span>
          </article>
        ))}
        <aside className="sy-sample-how" data-rv>
          <p className="pp-k">신청 방법</p>
          <ol>
            <li>파트너 문의에서 [샘플 박스] 선택</li>
            <li>사업자 확인 뒤 담당자 연락</li>
            <li>약 1주 안에 도착</li>
          </ol>
          <p className="sy-sample-fee">
            첫 박스 무료, 두 번째 박스부터 실비 {/* (가) PH-027 */}
          </p>
          <Link href={ask({ memo: "샘플 박스를 신청합니다." })} className="pp-btn light">
            샘플 박스 신청 <Arrow />
          </Link>
        </aside>
      </div>
    </section>
  );
}

/* ── ⑩ 문의 카드 ── */
export function SyContact() {
  return (
    <section className="pp-sec pp-contact" aria-labelledby="sy-contact-h">
      <div className="pp-contact-card" data-rv>
        <div>
          <p className="pp-k">SPEC REVIEW</p>
          <h2 id="sy-contact-h">
            현장 도면을 보내 주시면,
            <br />
            규격부터 맞춰 드립니다
          </h2>
          <p className="pp-d">도면과 필요한 조합, 수량을 남기면 규격 검토와 샘플 박스를 함께 안내드립니다.</p>
          <div className="pp-contact-acts">
            <Link href={ask({ memo: "현장 도면 규격 검토를 요청합니다." })} className="pp-btn light">
              규격 검토 요청 <Arrow />
            </Link>
            <Link href={ask({ memo: "샘플 박스를 신청합니다." })} className="pp-btn ghost">
              샘플 박스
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
            <dt>도면 검토</dt>
            <dd>도면 받고 약 3일</dd>{/* (가) PH-067 */}
          </div>
          <div>
            <dt>샘플 박스</dt>
            <dd>업체 확인 후 약 1주</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
