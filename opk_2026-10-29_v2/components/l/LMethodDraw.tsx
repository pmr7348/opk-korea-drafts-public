"use client";

import { useEffect, useRef } from "react";

/**
 * 문 방식 정면 도면 — 방식 목록 오른쪽 칸. 바뀔 때마다(key) 새로 그려진다:
 * 선이 차례로 그어지고(CSS md-draw, --s 순서) → 다 그려지면(1.5초) 움직이는 문짝(.mv)이 열렸다 닫혔다 반복(Web Animations — CSS 키프레임 안 var()가 SVG g 에 안 먹어서).
 * 그리는 결은 (03) 선 도면(LDraw)과 같다. 모양 · 움직임은 home-l.css .md
 */
const W = 600;
const H = 640;
const F = { x: 110, y: 120, w: 380, h: 440 }; // 문틀 안쪽
const FLOOR = F.y + F.h;

type M = { v: string; mv?: string; s: number; cls?: string; dx?: number; sx?: number; ox?: string };

function L({ d, s, cls = "" }: { d: string; s: number; cls?: string }) {
  return <path d={d} pathLength={1} className={`md-l ${cls}`} style={{ ["--s" as string]: s }} />;
}
const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y} H${x + w} V${y + h} H${x} Z`;
/** 문짝 한 장 = 바깥 틀 + 안쪽 유리 + 손잡이 */
const leaf = (x: number, w: number, handleRight = true) =>
  `${rect(x, F.y + 4, w, F.h - 8)} ${rect(x + 12, F.y + 18, w - 24, F.h - 36)} M${handleRight ? x + w - 22 : x + 22} ${F.y + 190} V${F.y + 270}`;

/** 방식마다 움직이는 문짝들: 밀림(dx) · 접힘/회전(sx, 기준점 ox) */
function leaves(slug: string): M[] {
  const third = F.w / 3;
  const half = F.w / 2;
  switch (slug) {
    case "perfect-sliding":
      return [
        { v: leaf(F.x, third + 6), s: 0.34 },
        { v: leaf(F.x + third, third + 6), s: 0.4, dx: -third + 12 },
        { v: leaf(F.x + third * 2, third), s: 0.46, dx: -third * 2 + 24 },
      ];
    case "two-panel-sliding":
      return [
        { v: leaf(F.x, half + 6), s: 0.34, dx: 0 },
        { v: leaf(F.x + half, half), s: 0.42, dx: -half + 16 },
      ];
    case "bi-parting-sliding":
      return [
        { v: leaf(F.x, half, true), s: 0.34, dx: -half + 18 },
        { v: leaf(F.x + half, half, false), s: 0.4, dx: half - 18 },
      ];
    case "pocket":
      return [{ v: leaf(F.x + 20, F.w - 40), s: 0.36, dx: F.w - 30 }];
    case "hidden-hanger":
      return [{ v: `${leaf(F.x + 40, F.w - 80)} M${F.x + 90} ${F.y + 4} V${F.y - 18} M${F.x + F.w - 90} ${F.y + 4} V${F.y - 18}`, s: 0.36, dx: 150 }];
    case "folding":
      return [{ v: [0, 1, 2, 3].map((i) => leaf(F.x + (F.w / 4) * i, F.w / 4, i % 2 === 0)).join(" "), s: 0.34, sx: 0.18, ox: "0% 50%" }];
    case "pivot":
      return [{ v: leaf(F.x + 60, F.w - 120), s: 0.36, sx: 0.12, ox: "33% 50%" }];
    case "swing":
      return [{ v: leaf(F.x + 10, F.w - 20, true), s: 0.36, sx: 0.28, ox: "0% 50%" }];
    default:
      return [];
  }
}

const NAMES: Record<string, string> = {
  "perfect-sliding": "PERFECT SLIDING",
  "two-panel-sliding": "TWO-PANEL SLIDING",
  "bi-parting-sliding": "BI-PARTING SLIDING",
  pocket: "POCKET",
  "hidden-hanger": "HIDDEN HANGER",
  folding: "FOLDING",
  pivot: "PIVOT",
  swing: "SWING",
};

export default function LMethodDraw({ slug, n }: { slug: string; n: number }) {
  const ls = leaves(slug);
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gs = Array.from(ref.current?.querySelectorAll<SVGGElement>(".mv") ?? []);
    const anims = gs.map((g, i) => {
      const m = ls[i];
      return g.animate(
        [
          { transform: "translateX(0px) scaleX(1)", offset: 0 },
          { transform: "translateX(0px) scaleX(1)", offset: 0.12 },
          { transform: `translateX(${m?.dx ?? 0}px) scaleX(${m?.sx ?? 1})`, offset: 0.88 },
          { transform: `translateX(${m?.dx ?? 0}px) scaleX(${m?.sx ?? 1})`, offset: 1 },
        ],
        { duration: 2600, delay: 1500 + i * 120, iterations: Infinity, direction: "alternate", easing: "cubic-bezier(.65, 0, .25, 1)" },
      );
    });
    return () => anims.forEach((a) => a.cancel());
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps
  const known = slug in NAMES;
  const hung = slug !== "swing" && slug !== "pivot";
  return (
    <svg ref={ref} className={`md md-${slug}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <text x="20" y="40" className="md-t" style={{ ["--s" as string]: 0 }}>
        {`FIG. ${String(n).padStart(2, "0")} — ${known ? NAMES[slug] : "COMING SOON"}, ELEVATION`}
      </text>
      {/* 천장 · 벽 · 바닥 */}
      <L d={`M20 ${F.y - 40} H${W - 20}`} s={0} />
      <L d={`M${F.x - 30} ${F.y - 40} V${FLOOR} M${F.x + F.w + 30} ${F.y - 40} V${FLOOR}`} s={0.06} cls="thin" />
      <L d={`M20 ${FLOOR} H${W - 20}`} s={0.1} />
      {/* 레일 + 롤러 점 (매다는 방식) */}
      {hung && known && <L d={`M${F.x - 20} ${F.y - 40} V${F.y - 14} H${F.x + F.w + 20} V${F.y - 40}`} s={0.16} />}
      {slug === "pocket" && <L d={rect(F.x + F.w + 2, F.y - 14, 26, F.h + 14)} s={0.2} cls="hatch" />}
      {/* 문틀 */}
      <L d={rect(F.x, F.y, F.w, F.h)} s={0.22} cls="thin" />
      {known ? (
        ls.map((m, i) => (
          <g
            key={i}
            className="mv"
            style={{ ["--dx" as string]: `${m.dx ?? 0}px`, ["--sx" as string]: m.sx ?? 1, ["--i" as string]: i, transformOrigin: m.ox ?? "50% 50%" }}
          >
            <L d={m.v} s={m.s} />
            {hung && (
              <>
                <circle cx={F.x + 30 + i * 4} cy={F.y - 6} r="5" className="md-dot" style={{ ["--s" as string]: m.s + 0.1 }} />
              </>
            )}
          </g>
        ))
      ) : (
        <>
          <L d={rect(F.x + F.w / 2 - 70, F.y + 4, 140, F.h - 8)} s={0.34} cls="dash" />
          <text x={W / 2} y={F.y + F.h / 2} textAnchor="middle" className="md-t" style={{ ["--s" as string]: 0.5 }}>
            ?
          </text>
        </>
      )}
      {/* 주석 */}
      {slug === "swing" && <L d={`M${F.x + 10} ${FLOOR - 4} A ${F.w - 20} ${F.w - 20} 0 0 1 ${F.x + F.w - 10} ${FLOOR - F.w + 16}`} s={0.6} cls="dash" />}
      {slug === "pivot" && <L d={`M${F.x + 60 + (F.w - 120) / 3} ${F.y - 30} V${FLOOR + 14}`} s={0.6} cls="axis" />}
      {hung && known && (
        <text x={F.x} y={FLOOR + 34} className="md-t" style={{ ["--s" as string]: 0.7 }}>
          NO FLOOR RAIL
        </text>
      )}
      {(slug === "swing" || slug === "pivot") && (
        <text x={F.x} y={FLOOR + 34} className="md-t" style={{ ["--s" as string]: 0.7 }}>
          {slug === "pivot" ? "PIVOT AXIS" : "HINGE — SLOW CLOSE"}
        </text>
      )}
    </svg>
  );
}
