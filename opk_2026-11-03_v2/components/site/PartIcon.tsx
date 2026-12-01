const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** 시스템 4부품 단순 도식 */
export function PartIcon({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true">
      {kind === "frame" && (
        <g {...p}>
          <rect x="14" y="6" width="28" height="44" />
          <rect x="18" y="10" width="20" height="36" />
        </g>
      )}
      {kind === "glass" && (
        <g {...p}>
          <rect x="16" y="6" width="24" height="44" />
          <path d="M22 16l8-6M22 26l14-10M26 34l10-8" />
        </g>
      )}
      {kind === "hardware" && (
        <g {...p}>
          <path d="M6 14h44" />
          <path d="M6 18h44" />
          <circle cx="20" cy="16" r="5" />
          <circle cx="36" cy="16" r="5" />
          <path d="M20 21v10M36 21v10M16 31h24" />
        </g>
      )}
      {kind === "handle" && (
        <g {...p}>
          <rect x="16" y="6" width="24" height="44" />
          <path d="M34 18v20" strokeWidth={3} />
        </g>
      )}
    </svg>
  );
}
