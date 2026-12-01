import type { DoorKind } from "@/content/products";

type Props = { kind: DoorKind; open?: number; tone?: "light" | "dark"; className?: string; label?: string };

/** Line illustration of each door system. Replaces product photos until real assets arrive. */
export default function DoorArt({ kind, open = 0.35, tone = "light", className, label }: Props) {
  const ink = tone === "dark" ? "#ffffff" : "#0e0f10";
  const quiet = tone === "dark" ? "rgba(247,246,242,.28)" : "rgba(14,15,16,.18)";
  const glass = tone === "dark" ? "rgba(141,212,189,.07)" : "rgba(0,102,70,.045)";
  const accent = tone === "dark" ? "#8dd4bd" : "#006646";
  const X0 = 70, X1 = 330, Y0 = 70, Y1 = 450, H = Y1 - Y0;

  const panel = (x: number, w: number, key: string | number, handle = true) => (
    <g key={key}>
      <rect x={x} y={Y0 + 8} width={w} height={H - 14} fill={glass} stroke={ink} strokeWidth={2.2} />
      <line x1={x + 6} y1={Y0 + 30} x2={x + 6} y2={Y1 - 28} stroke={quiet} strokeWidth={1} />
      {handle && <line x1={x + w - 12} y1={Y0 + H * 0.42} x2={x + w - 12} y2={Y0 + H * 0.62} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />}
    </g>
  );

  let body: React.ReactNode = null;
  const W = X1 - X0;
  if (kind === "three") {
    const w = W / 3;
    body = [2, 1, 0].map((i) => panel(X0 + i * w * (1 - open), w, i, i === 2));
  } else if (kind === "two") {
    const w = W / 2;
    body = [1, 0].map((i) => panel(X0 + i * w * (1 - open), w, i, i === 1));
  } else if (kind === "one") {
    body = panel(X0 + W * 0.5 * (1 - open), W * 0.5, 0);
  } else if (kind === "synchro") {
    const w = W / 2, d = w * open * 0.8;
    body = [panel(X0 - d, w, "l", false), panel(X0 + w + d, w, "r", false)];
  } else if (kind === "pocket") {
    const w = W * 0.62, x = X0 + W - w - w * open * 0.9;
    body = (
      <>
        {panel(x, w, 0)}
        <rect x={X0 - 52} y={Y0} width={52} height={H} fill={tone === "dark" ? "#1c1d1f" : "#f5f6f7"} stroke={ink} strokeWidth={1.4} />
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={i} x1={X0 - 52} y1={Y0 + 20 + i * 26} x2={X0} y2={Y0 + i * 26} stroke={quiet} strokeWidth={1} />
        ))}
      </>
    );
  } else if (kind === "swing") {
    const w = W * 0.62, x = X0 + (W - w) / 2;
    body = (
      <>
        <rect x={x - 6} y={Y0 + 2} width={w + 12} height={H - 2} fill="none" stroke={ink} strokeWidth={1.4} />
        {panel(x, w, 0)}
        <path d={`M${x + w} ${Y1 + 4} A ${w} ${w * 0.18} 0 0 1 ${x + w - w * 0.9} ${Y1 + 26}`} fill="none" stroke={accent} strokeWidth={1.2} strokeDasharray="4 4" />
      </>
    );
  } else if (kind === "pivot") {
    // center-pivot door, drawn turning on its middle axis
    const w = W * 0.6, cx = X0 + W / 2, half = (w / 2) * (1 - open * 0.7), lean = 22 * open;
    body = (
      <>
        <polygon points={`${cx - half},${Y0 + 8 + lean} ${cx + half},${Y0 + 8 - lean * 0.4} ${cx + half},${Y1 - 6 + lean * 0.4} ${cx - half},${Y1 - 6 - lean}`} fill={glass} stroke={ink} strokeWidth={2.2} />
        <line x1={cx} y1={Y0 - 4} x2={cx} y2={Y1 + 8} stroke={accent} strokeWidth={1.2} strokeDasharray="5 5" />
        <circle cx={cx} cy={Y1 + 8} r={4} fill={accent} />
        <line x1={cx + half - 12} y1={Y0 + H * 0.42} x2={cx + half - 12} y2={Y0 + H * 0.62} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
      </>
    );
  } else if (kind === "folding") {
    const n = 4, seg = (W * (1 - open * 0.55)) / n, skew = 18 * open;
    body = Array.from({ length: n }).map((_, i) => {
      const x = X0 + i * seg, dir = i % 2 ? -1 : 1;
      return (
        <polygon key={i} points={`${x},${Y0 + 8} ${x + seg},${Y0 + 8 + dir * skew} ${x + seg},${Y1 - 6 + dir * skew} ${x},${Y1 - 6}`} fill={glass} stroke={ink} strokeWidth={2} />
      );
    });
  }

  return (
    <svg viewBox="0 0 400 500" className={className} role="img" aria-label={label ?? "도어 시스템 일러스트"}>
      {/* walls */}
      <line x1={X0 - 2} y1={Y0 - 30} x2={X0 - 2} y2={Y1 + 30} stroke={quiet} strokeWidth={1} />
      <line x1={X1 + 2} y1={Y0 - 30} x2={X1 + 2} y2={Y1 + 30} stroke={quiet} strokeWidth={1} />
      {/* ceiling + rail */}
      <line x1={20} y1={Y0 - 10} x2={380} y2={Y0 - 10} stroke={quiet} strokeWidth={1} />
      <rect x={X0 - 60} y={Y0 - 8} width={W + 120} height={10} fill="none" stroke={ink} strokeWidth={1.6} />
      <line x1={X0 - 60} y1={Y0 - 3} x2={X1 + 60} y2={Y0 - 3} stroke={accent} strokeWidth={1.4} />
      {body}
      {/* floor: no rail, only a pin guide */}
      <line x1={20} y1={Y1 + 8} x2={380} y2={Y1 + 8} stroke={ink} strokeWidth={1.4} />
      <circle cx={X0 + 10} cy={Y1 + 8} r={3} fill={accent} />
    </svg>
  );
}
