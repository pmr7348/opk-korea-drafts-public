import type { DoorKind } from "@/content/products";
import type { FeatureIcon, PartIcon } from "@/content/doors";

/** 특징 · 부품 아이콘 — 24px 선 아이콘, currentColor */
const P: Record<FeatureIcon | PartIcon, React.ReactNode> = {
  link: <><rect x="3" y="6" width="6" height="12" rx="1" /><rect x="9" y="6" width="6" height="12" rx="1" /><rect x="15" y="6" width="6" height="12" rx="1" /><path d="M5 3h14M16 3l2 0" /></>,
  mount: <><path d="M2 4h20" /><rect x="5" y="6" width="14" height="3" rx="1" /><path d="M8 9v11M16 9v11" /></>,
  rail: <><rect x="2" y="9" width="20" height="6" rx="1.5" /><path d="M4 12h16" /></>,
  damping: <><path d="M3 18c5 0 7-12 12-12 3 0 4 1 6 1" /><path d="M21 4v6" /></>,
  load: <><path d="M9 7a3 3 0 016 0" /><path d="M6 9h12l2 11H4z" /></>,
  width: <><path d="M3 5v14M21 5v14M5 12h14M8 9l-3 3 3 3M16 9l3 3-3 3" /></>,
  split: <><rect x="6" y="5" width="5" height="14" rx="1" /><rect x="13" y="5" width="5" height="14" rx="1" /><path d="M2 12h2M20 12h2" /></>,
  pocket: <><rect x="2" y="4" width="7" height="16" /><path d="M2 8l7-3M2 13l7-3M2 18l7-3" /><rect x="11" y="5" width="9" height="14" rx="1" /></>,
  height: <><path d="M5 3h14M5 21h14M12 5v14M9 8l3-3 3 3M9 16l3 3 3-3" /></>,
  pivot: <><circle cx="12" cy="12" r="2" /><path d="M12 3v18" strokeDasharray="2 2" /><path d="M5 7a9 9 0 0114 0" /></>,
  stop: <><path d="M4 20V6M4 20h14" /><path d="M4 12a8 8 0 018 8" /><circle cx="4" cy="20" r="1.2" /></>,
  frame: <><rect x="6" y="3" width="12" height="18" rx="1" /><rect x="8.5" y="5.5" width="7" height="13" /></>,
  magnet: <><path d="M6 4v8a6 6 0 0012 0V4" /><path d="M6 8h3M15 8h3M9 4v8a3 3 0 006 0V4" /></>,
  hidden: <><path d="M2 5h8v3h4V5h8" /><rect x="10.5" y="8" width="3" height="2" /><rect x="7" y="11" width="10" height="10" rx="1" /></>,
  roller: <><circle cx="8" cy="9" r="3" /><circle cx="16" cy="9" r="3" /><path d="M8 12v3h8v-3M12 15v6" /></>,
  damper: <><rect x="3" y="9" width="11" height="6" rx="1.5" /><path d="M14 12h7M19 10v4" /></>,
  linkage: <><circle cx="6" cy="12" r="3" /><circle cx="18" cy="12" r="3" /><path d="M6 9h12M6 15h12" /></>,
  guide: <><path d="M2 19h20" /><path d="M10 19v-5h4v5" /><rect x="8" y="5" width="8" height="8" rx="1" /></>,
  hinge: <><rect x="8" y="3" width="8" height="18" rx="1.5" /><path d="M12 3v18M8 8h8M8 16h8" /></>,
  handle: <><rect x="5" y="3" width="10" height="18" rx="1" /><path d="M18 8v8" strokeWidth="2.2" strokeLinecap="round" /></>,
  bar: <><rect x="10" y="2" width="4" height="20" rx="1" /><path d="M5 6v12M19 6v12" strokeDasharray="2 2" /></>,
};
export function Glyph({ name, className = "h-6 w-6" }: { name: FeatureIcon | PartIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
      {P[name]}
    </svg>
  );
}

/** 열리는 모양 — 위에서 본 도식 아이콘 (이름을 몰라도 모양으로 찾게) */
export function OpenGlyph({ kind, className = "h-7 w-12" }: { kind: DoorKind; className?: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const };
  const wall = <path d="M2 4v16M46 4v16" stroke="currentColor" strokeWidth="1" opacity=".35" />;
  const body: Record<DoorKind, React.ReactNode> = {
    three: <><path d="M6 8h12M14 12h12M22 16h12" {...s} /><path d="M38 12h6M41 9l3 3-3 3" {...s} strokeWidth={1.4} /></>,
    two: <><path d="M6 10h18M24 14h18" {...s} /><path d="M18 18h-6M15 15l-3 3 3 3" {...s} strokeWidth={1.4} /></>,
    synchro: <><path d="M8 12h12M28 12h12" {...s} /><path d="M18 6l-4 0M14 4l-2 2 2 2M30 6l4 0M34 4l2 2-2 2" {...s} strokeWidth={1.4} /></>,
    pocket: <><rect x="2" y="7" width="12" height="10" fill="currentColor" opacity=".15" /><path d="M8 12h20" {...s} /><path d="M34 12h-6M31 9l-3 3 3 3" {...s} strokeWidth={1.4} /></>,
    one: <><path d="M4 6h40" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" /><path d="M10 12h18" {...s} /><path d="M32 12h8M37 9l3 3-3 3" {...s} strokeWidth={1.4} /></>,
    folding: <><path d="M6 16l6-8 6 8 6-8 6 8" {...s} /><path d="M36 12h6M39 9l3 3-3 3" {...s} strokeWidth={1.4} /></>,
    pivot: <><path d="M16 18l16-12" {...s} /><circle cx="24" cy="12" r="2" fill="currentColor" /><path d="M10 12a14 14 0 0028 0" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" /></>,
    swing: <><path d="M8 18l16-12" {...s} /><circle cx="8" cy="18" r="1.8" fill="currentColor" /><path d="M8 18h20a20 20 0 00-4-12" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" /></>,
  };
  return <svg viewBox="0 0 48 24" className={className} aria-hidden>{wall}{body[kind]}</svg>;
}
