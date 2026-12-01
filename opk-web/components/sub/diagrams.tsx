"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { DoorKind } from "@/content/products";
import { SHOW_DRAFT } from "@/content/draft";

/**
 * 도식 — 기술 페이지 숨김 하드웨어 · 마감 품질, 도어 상세 열리는 방식 · 숨김 구조 · 설치 방식이 같은 도식을 쓴다.
 * 색: 잉크(#191f28) 선 + 마운틴 그린 강조 + 민트 유리.
 */
const INK = "#191f28", MUTED = "#8b95a1", GREEN = "#00523c", GLASS = "rgba(76,165,133,.10)", SLAB = "#e5e8eb";
const T = { fontFamily: "var(--font-display)", fontSize: 11 } as const;
/** 천장 단면 mm 수치(천장 홈 · 최소 간격 · 세로바) 출처 확인 여부. 지금은 가데이터로 표시(content/draft.ts) */
const DIMS_CONFIRMED = SHOW_DRAFT;

/** 천장 단면 — 노출(레일을 마감재로 감쌈) / 매립(천장 홈 안으로) */
export function CeilingSection({ mode, dims = false, className = "w-full" }: { mode: "exposed" | "recessed" | "frame"; dims?: boolean; className?: string }) {
  if (mode === "frame") {
    return (
      <svg viewBox="0 0 320 220" className={className} role="img" aria-label="문틀 설치 단면">
        <rect x="40" y="20" width="16" height="190" fill={SLAB} /><rect x="264" y="20" width="16" height="190" fill={SLAB} />
        <rect x="56" y="20" width="10" height="190" fill="none" stroke={INK} strokeWidth="1.5" />
        <rect x="70" y="26" width="150" height="178" fill={GLASS} stroke={INK} strokeWidth="2" />
        <circle cx="61" cy="60" r="3" fill={GREEN} /><circle cx="61" cy="170" r="3" fill={GREEN} />
        <path d="M220 204 A150 40 0 0 0 90 214" fill="none" stroke={GREEN} strokeDasharray="4 4" />
        <text x="76" y="16" {...T} fill={MUTED}>문틀 · 힌지</text>
      </svg>
    );
  }
  const rec = mode === "recessed";
  return (
    <svg viewBox="0 0 320 220" className={className} role="img" aria-label={rec ? "천장 매립 단면" : "천장 노출 단면"}>
      {/* 천장 슬래브 */}
      {rec ? (
        <path d="M0 10h320v34H175v-26h-30v26H0z" fill={SLAB} />
      ) : (
        <rect x="0" y="10" width="320" height="22" fill={SLAB} />
      )}
      {/* 레일 + 롤러 */}
      {rec ? (
        <>
          <rect x="149" y="22" width="22" height="18" rx="2" fill="none" stroke={INK} strokeWidth="1.6" />
          <circle cx="160" cy="34" r="4" fill="none" stroke={GREEN} strokeWidth="1.6" />
        </>
      ) : (
        <>
          <rect x="120" y="32" width="80" height="24" rx="3" fill="#f5f6f7" stroke={MUTED} strokeDasharray="3 3" />
          <rect x="146" y="34" width="28" height="16" rx="2" fill="none" stroke={INK} strokeWidth="1.6" />
          <circle cx="160" cy="45" r="4" fill="none" stroke={GREEN} strokeWidth="1.6" />
        </>
      )}
      {/* 문짝 */}
      <rect x="150" y={rec ? 48 : 60} width="20" height={rec ? 150 : 140} fill={GLASS} stroke={INK} strokeWidth="2" />
      <line x1="160" y1={rec ? 40 : 50} x2="160" y2={rec ? 48 : 60} stroke={INK} strokeWidth="1.5" />
      {/* 바닥 */}
      <line x1="0" y1="206" x2="320" y2="206" stroke={INK} strokeWidth="1.2" />
      <rect x="155" y="200" width="10" height="6" fill={GREEN} />
      {/* 라벨 */}
      <text x="14" y="70" {...T} fill={MUTED}>{rec ? "천장 안으로 레일을 넣음" : "레일을 마감재로 감쌈"}</text>
      {/* 출처 확인 전까지 수치 표시 끔 (D8). 확인되면 DIMS_CONFIRMED를 true로 */}
      {DIMS_CONFIRMED && dims && rec && (
        <>
          <path d="M145 4h30M145 1v6M175 1v6" stroke={GREEN} strokeWidth="1.2" />
          <text x="182" y="9" {...T} fill={GREEN} fontWeight="600">천장 홈 18mm</text>
          <path d="M196 44v4M192 44h8M192 48h8" stroke={GREEN} strokeWidth="1.2" />
          <text x="204" y="50" {...T} fill={GREEN} fontWeight="600">문과 최소 간격 4mm</text>
          <path d="M150 126h-14M170 126h14" stroke={GREEN} strokeWidth="1.2" />
          <text x="188" y="129" {...T} fill={GREEN} fontWeight="600">슬림 세로바 17mm</text>
        </>
      )}
    </svg>
  );
}

/** 마감 간격 — 정면에서 본 두 짝 + mm 수치 */
export function GapDiagram({ gaps, className = "w-full" }: { gaps: { between: number; top: number; bottom: number; side: number; rail: number }; className?: string }) {
  const label = (x: number, y: number, t: string, anchor: "start" | "middle" | "end" = "start") => <text x={x} y={y} {...T} fontSize={12} fontWeight="600" fill={GREEN} textAnchor={anchor}>{t}</text>;
  return (
    <svg viewBox="0 0 520 330" className={className} role="img" aria-label="문 사이 · 상부 · 바닥 · 측면 간격 도식">
      <rect x="0" y="0" width="520" height="26" fill={SLAB} />
      <rect x="40" y="26" width="440" height="12" fill="none" stroke={INK} strokeWidth="1.4" />
      <line x1="40" y1="32" x2="480" y2="32" stroke={GREEN} strokeDasharray="2 3" />
      <rect x="40" y="26" width="18" height="290" fill={SLAB} /><rect x="462" y="26" width="18" height="290" fill={SLAB} />
      <rect x="58" y="44" width="200" height="262" fill={GLASS} stroke={INK} strokeWidth="2" />
      <rect x="262" y="44" width="200" height="262" fill={GLASS} stroke={INK} strokeWidth="2" />
      <line x1="0" y1="316" x2="520" y2="316" stroke={INK} strokeWidth="1.2" />
      {/* 수치 */}
      <path d="M258 70h-22M262 70h22" stroke={GREEN} />{label(260, 90, `문 사이 ${gaps.between}mm`, "middle")}
      <path d="M150 38v6" stroke={GREEN} strokeWidth="2" />{label(156, 60, `상부 ${gaps.top}mm`)}
      <path d="M150 306v10" stroke={GREEN} strokeWidth="2" />{label(156, 300, `바닥 ${gaps.bottom}mm`)}
      <path d="M58 180h-0" stroke={GREEN} />{label(66, 184, `측면 ${gaps.side}mm`)}
      {label(480, 20, `레일 간격 ${gaps.rail}mm`, "end")}
    </svg>
  );
}

/** 위에서 본 열림 도식 — 문짝이 반복해서 열리고 닫힘 */
export function TopView({ kind, variant, className = "w-full" }: { kind: DoorKind; variant?: number; className?: string }) {
  const reduce = useReducedMotion();
  const loop = (to: number | string, from: number | string = 0) => reduce
    ? { initial: false as const, animate: undefined }
    : { initial: false as const, animate: { x: [from, to, to, from, from] as never }, transition: { duration: 5, times: [0, 0.35, 0.55, 0.9, 1], repeat: Infinity, ease: [0.22, 1, 0.36, 1] as never } };
  const rot = (to: number, origin: string) => reduce
    ? { style: { transformOrigin: origin, transformBox: "fill-box" as const } }
    : { style: { transformOrigin: origin, transformBox: "fill-box" as const }, animate: { rotate: [0, to, to, 0, 0] }, transition: { duration: 5, times: [0, 0.35, 0.55, 0.9, 1], repeat: Infinity, ease: [0.22, 1, 0.36, 1] as never } };
  const leaf = (x: number, y: number, w: number) => <rect x={x} y={y} width={w} height={8} rx={2} fill={INK} />;
  const walls = <><rect x="0" y="40" width="30" height="60" fill={SLAB} /><rect x="370" y="40" width="30" height="60" fill={SLAB} /></>;

  let body: React.ReactNode = null;
  if (kind === "three") {
    body = <>
      {[0, 1, 2].map((i) => <line key={i} x1="30" x2="370" y1={56 + i * 14} y2={56 + i * 14} stroke={SLAB} strokeDasharray="3 4" />)}
      <motion.g {...loop(-226)}>{leaf(256, 80, 114)}</motion.g>
      <motion.g {...loop(-113)}>{leaf(143, 66, 117)}</motion.g>
      {leaf(30, 52, 117)}
    </>;
  } else if (kind === "two") {
    body = <>
      <motion.g {...loop(-170)}>{leaf(200, 72, 170)}</motion.g>
      {leaf(30, 58, 174)}
    </>;
  } else if (kind === "synchro") {
    const both = variant !== 0;
    body = <>
      <motion.g {...loop(-150)}>{leaf(30, 66, 172)}</motion.g>
      {both ? <motion.g {...loop(150)}>{leaf(198, 66, 172)}</motion.g> : leaf(198, 66, 172)}
    </>;
  } else if (kind === "pocket") {
    body = <>
      <motion.g {...loop(-226)}>{leaf(140, 66, 230)}</motion.g>
      {/* 벽 속 포켓: 문짝이 두 벽면 사이로 들어감 */}
      <rect x="0" y="48" width="140" height="12" fill={SLAB} /><rect x="0" y="80" width="140" height="12" fill={SLAB} />
      <rect x="370" y="40" width="30" height="60" fill={SLAB} />
      <text x="8" y="40" {...T} fill={MUTED}>벽 속 포켓</text>
    </>;
  } else if (kind === "one") {
    body = <motion.g {...loop(-170)}>{leaf(200, 66, 170)}</motion.g>;
  } else if (kind === "folding") {
    const n = 4, w = 85;
    body = <>
      {Array.from({ length: n }).map((_, i) => (
        <motion.g key={i} {...(reduce ? {} : { animate: { x: [0, -i * 62, -i * 62, 0, 0] }, transition: { duration: 5, times: [0, 0.35, 0.55, 0.9, 1], repeat: Infinity, ease: [0.22, 1, 0.36, 1] as never } })}>
          <motion.rect x={30 + i * w} y={66} width={w} height={8} rx={2} fill={INK} {...rot(i % 2 ? -42 : 42, i % 2 ? "100% 50%" : "0% 50%")} />
        </motion.g>
      ))}
    </>;
  } else if (kind === "pivot") {
    body = <>
      <rect x="0" y="62" width="60" height="16" fill={SLAB} /><rect x="340" y="62" width="60" height="16" fill={SLAB} />
      <circle cx="200" cy="70" r="140" fill="none" stroke={SLAB} strokeDasharray="3 4" />
      <motion.rect x={60} y={66} width={280} height={8} rx={2} fill={INK} {...rot(90, "50% 50%")} />
      <circle cx="200" cy="70" r="5" fill={GREEN} />
    </>;
  } else if (kind === "swing") {
    body = <>
      <rect x="0" y="62" width="90" height="16" fill={SLAB} /><rect x="296" y="62" width="104" height="16" fill={SLAB} />
      <path d="M290 70 A200 200 0 0 0 125 -127" fill="none" stroke={SLAB} strokeWidth="1.5" strokeDasharray="3 4" />
      <motion.rect x={90} y={66} width={200} height={8} rx={2} fill={INK} {...rot(-80, "0% 50%")} />
      <circle cx="90" cy="70" r="5" fill={GREEN} />
      <rect x="290" y="62" width="6" height="16" fill={GREEN} opacity=".6" />
    </>;
  }
  const turn = kind === "pivot" || kind === "swing";
  return (
    <svg viewBox={turn ? "0 -140 400 300" : "0 20 400 100"} className={className} role="img" aria-label="위에서 본 열림 도식">
      {!turn && kind !== "pocket" && walls}
      {body}
    </svg>
  );
}
