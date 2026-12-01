"use client";

import Dropdown from "@/components/g/Dropdown"; // 11-19: 유리 두께 고르기 — 공통 드롭다운
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Calc3D from "@/components/site/Calc3D";
import { SubSecHead } from "@/components/site/sub";
import { BtnInner } from "@/components/site/SubBtn";

/**
 * 11-18 dasom-v2 이식: gak SystemPlus.tsx 에서 「치수 계산기(SyCalc)」 · 「설치 전에 확인할 것(SyInstall)」만 떼어 옴.
 * 다솜 시스템 페이지(SysTabs · SystemDiagram · PartOptions · ComboTable · EntSpecs …)는 그대로 두고 이 두 구간만 끼움. 스타일 system-calc.css
 * 계산기는 참고용 — 겹침 · 무게 계수는 화면에 적어 둔 가정값.
 */
// 다솜 결: 머리는 다솜 SubSecHead(제목 + 설명), 영문 머리말(k)은 쓰지 않음
const Head = ({ t, d, id }: { k?: string; t: string; d?: string; id: string }) => (
  <div id={id}>
    <SubSecHead title={t} note={d} />
  </div>
);
const ask = (q: Record<string, string>) => `/enterprise/contact?${new URLSearchParams(q)}`;


/* ── ④ 치수 계산기 (참고용) ── */
const CALC = [
  { code: "1S", n: 1, type: "single" },
  { code: "2S", n: 2, type: "stack" },
  { code: "3S", n: 3, type: "stack" },
  { code: "4S", n: 4, type: "stack" },
  { code: "양개 2짝", n: 2, type: "bi" },
] as const;
const OVERLAP = 50; // 짝 사이 겹침(mm) — 가정값
const KG_PER_MM_M2 = 2.5; // 유리 1mm 두께당 m² 무게(kg)
const FRAME_KG = 4; // 문짝 1장 골조 · 하드웨어 무게 가정(kg)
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
    return { n, type: c.type, panel: Math.round(panel), left, right, rail: Math.round(rail), kg: Math.round(kg * 10) / 10, limit, okW: panel >= 600, okKg: kg <= limit };
  }, [code, W, H, t]);
  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v || 0));
  return (
    <section id="calc" className="px-sec sy-anchor" aria-labelledby="sy-calc-h">
      <Head id="sy-calc-h" k="QUICK SIZING" t="치수 계산기" d="개구부 크기와 조합을 넣으면 문짝 1장 폭 / 레일 길이 / 예상 무게를 바로 계산합니다. 견적 전 가늠용 참고값이에요." />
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
          {(badW || badH) && (
            <p className="sy-warn">
              {badW && "개구부 폭은 600~9,000mm 사이로 계산해요. "}
              {badH && "개구부 높이는 1,800~3,200mm 사이로 계산해요."}
            </p>
          )}
          <input className="sy-range" type="range" min={900} max={6000} step={10} value={clamp(w, 900, 6000)} onChange={(e) => setW(+e.target.value)} aria-label="개구부 폭 조절" />
          <p className="sy-assume">가정: 짝 사이 겹침 {OVERLAP}mm / 유리 {KG_PER_MM_M2}kg/㎡·mm / 문짝당 골조 / 하드웨어 {FRAME_KG}kg / 레일 여유 100mm</p>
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
              <span className="sy-3d-chip b">개구부 {W.toLocaleString()} × {H.toLocaleString()}mm / 문짝 {r.panel.toLocaleString()}mm</span>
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
              <span className={r.okW ? "ok" : "warn"}>{r.okW ? "최소 폭 600mm 이상" : "600mm보다 좁아요 / 짝 수를 줄여 보세요"}</span>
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
              <span className={r.okKg ? "ok" : "warn"}>{r.okKg ? `하중 ${r.limit}kg 안쪽` : `하중 ${r.limit}kg 초과 / 유리를 얇게`}</span>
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
          <Link href={ask({ memo: `치수 검토 요청 — 조합 ${code} / 개구부 ${w}×${h}mm / 유리 ${t}mm (계산: 문짝 ${r.panel}mm / 레일 ${r.rail}mm)` })} className="btn2 btn2-fill sy-calc-cta">
            <BtnInner>이 치수로 규격 검토 요청</BtnInner>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── ⑤ 설치 조건 — 단면 도식 4장 ── */
const INSTALL = [
  { k: "천장 보강", d: "상부 레일을 고정할 천장 안쪽에 합판이나 각재로 보강합니다. 문짝 무게를 천장이 받기 때문이에요.", tag: "필수", art: "ceil", img: "/media/system/ins-ceil.webp", lg: [["#5b5953", "슬래브"], ["#9c6b38", "보강재"], ["#cfcdc6", "천장판"], ["#1d201c", "상부 레일"]] },
  { k: "천장 매립 홈", d: "매립형은 천장에 레일이 들어갈 홈을 냅니다. 행거도어 기준 홈 폭 18mm.", tag: "매립형", art: "groove", img: "/media/system/ins-groove.webp", lg: [["#cfcdc6", "천장판 홈"], ["#1d201c", "숨은 레일"], ["#9c6b38", "틀"]] },
  { k: "바닥 / 가이드", d: "바닥 레일 없이 작은 하부 가이드만 둡니다. 바닥 마감 높이를 먼저 확인해 주세요.", tag: "필수", art: "floor", img: "/media/system/ins-floor.webp", lg: [["#6eb92b", "하부 가이드"], ["#8c6440", "바닥 마감"]] },
  { k: "마감 순서", d: "천장 마감 전에 레일 위치와 보강을 확정하고, 마감 후 레일 → 문짝 → 조정 순으로 설치합니다.", tag: "순서", art: "order" },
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
        <text x="200" y="74" className="t start s">레일이 천장 안에 숨어</text>
        <text x="200" y="86" className="t start s">마감선만 보여요</text>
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
        <text x="22" y="74" className="t start s">이어져요</text>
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
          { s: "문짝 / 조정", d: "높이 / 감속" },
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
        <text x="130" y="26" className="t s">마감 전에 레일 위치 / 보강을 먼저 확정</text>
      </>
    )}
  </svg>
);
export function SyInstall() {
  return (
    <section id="install" className="px-sec sy-anchor" aria-labelledby="sy-ins-h">
      <div className="sy-ins-top">
        <Head id="sy-ins-h" k="SITE REQUIREMENTS" t="설치 전에 확인할 것" d="현장에서 미리 맞춰 두면 시공이 빨라지고 하자가 줄어듭니다. 허용 오차 / 보강 규격은 본사 시공 가이드로 확정합니다." />
        <figure className="sy-ins-ph" data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/system/sy-install.webp" alt="천장 보강 위에 상부 레일을 고정하는 시공 모습" loading="lazy" />
          <span className="pp-note">AI 연출 이미지</span>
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

